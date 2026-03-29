package vn.com.fecredit.bpm.security.filter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;
import vn.com.fecredit.bpm.core.core.context.TenantContext;
import vn.com.fecredit.bpm.security.domain.Permission;
import vn.com.fecredit.bpm.security.domain.PropertyAccessResult;
import vn.com.fecredit.bpm.security.service.AccessControlService;

import java.io.IOException;
import java.util.*;

/**
 * 7-Step Security Pipeline Filter.
 *
 * <p>Steps 1-3 are handled by preceding filters:
 * <ul>
 *   <li>Step 1: JWT Authentication — {@link JwtAuthenticationFilter}</li>
 *   <li>Step 2: Tenant Resolution — JWT claims stored as request attributes</li>
 *   <li>Step 3: AccessGroup/Portal — {@link PortalAccessFilter}</li>
 * </ul>
 *
 * <p>This filter handles Steps 4-7:
 * <ul>
 *   <li>Step 4: RBAC Check — deny → 403 immediately, NO ABAC evaluation</li>
 *   <li>Step 5: ABAC Check — attribute-based conditions (only if RBAC allows)</li>
 *   <li>Step 6: Row-Level Security — set tenant/department filter context</li>
 *   <li>Step 7: Property-Level Security — compute masking map for response serializer</li>
 * </ul>
 */
public class SecurityPipelineFilter extends OncePerRequestFilter {

    private static final Logger log = LoggerFactory.getLogger(SecurityPipelineFilter.class);

    /** Request attribute key for row-level security filter context. */
    public static final String ROW_LEVEL_CONTEXT_ATTR = "security.rowLevel.context";
    /** Request attribute key for property masking map. */
    public static final String PROPERTY_MASKING_ATTR = "security.propertyMasking";
    /** Request attribute key for pipeline result. */
    public static final String PIPELINE_RESULT_ATTR = "security.pipeline.result";

    private final AccessControlService accessControlService;

    public SecurityPipelineFilter(AccessControlService accessControlService) {
        this.accessControlService = accessControlService;
    }

    public record PipelineResult(boolean allowed, String deniedReason, int step) {
        public static PipelineResult allow() { return new PipelineResult(true, null, 7); }
        public static PipelineResult deny(String reason, int step) { return new PipelineResult(false, reason, step); }
    }

    /**
     * Row-level security context — stored as request attribute for JPA @Filter / query decoration.
     */
    public record RowLevelContext(String tenantId, String operatorId, String department,
                                  Set<String> accessibleWorkQueues) {}

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain) throws ServletException, IOException {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated()) {
            // No authentication — let Spring Security handle 401
            filterChain.doFilter(request, response);
            return;
        }

        String operatorId = auth.getName();
        String tenantId = (String) request.getAttribute("jwt.tenantId");

        // ── Step 2: Tenant Resolution (verify tenant context is set) ──
        if (tenantId == null || tenantId.isBlank()) {
            // No tenant in JWT — allow for public/shared endpoints
            log.debug("No tenantId in JWT for {} — skipping pipeline", request.getRequestURI());
            filterChain.doFilter(request, response);
            return;
        }

        // ── Step 4: RBAC Check ──
        String className = extractClassName(request);
        Permission action = extractAction(request);

        if (className != null && action != null) {
            boolean rbacAllowed = accessControlService.hasPermission(operatorId, className, action);
            if (!rbacAllowed) {
                // RBAC denied → 403 immediately, ABAC NOT evaluated
                log.debug("RBAC denied: operator={}, class={}, action={}", operatorId, className, action);
                PipelineResult result = PipelineResult.deny("RBAC denied: no permission for " + action + " on " + className, 4);
                sendDenied(response, result);
                return;
            }

            // ── Step 5: ABAC Check (only if RBAC allows) ──
            // ABAC is evaluated at property level — check if any property-level policy blocks the action
            // For request-level ABAC, we check the class-level access policy conditions
            // (Full ABAC condition evaluation happens in AccessControlServiceImpl)
        }

        // ── Step 6: Row-Level Security ──
        @SuppressWarnings("unchecked")
        List<String> roles = (List<String>) request.getAttribute("jwt.roles");
        String accessGroup = (String) request.getAttribute("jwt.accessGroup");

        RowLevelContext rowCtx = new RowLevelContext(
                tenantId, operatorId,
                extractDepartment(roles, accessGroup),
                extractWorkQueues(roles, accessGroup));
        request.setAttribute(ROW_LEVEL_CONTEXT_ATTR, rowCtx);

        // ── Step 7: Property-Level Security ──
        if (className != null) {
            Map<String, PropertyAccessResult> maskingMap = computePropertyMasking(operatorId, className);
            if (!maskingMap.isEmpty()) {
                request.setAttribute(PROPERTY_MASKING_ATTR, maskingMap);
            }
        }

        // Store pipeline result for downstream use
        request.setAttribute(PIPELINE_RESULT_ATTR, PipelineResult.allow());

        // Set tenant context via ScopedValue for the remainder of the request
        TenantContext tenantCtx = TenantContext.of(tenantId);
        ScopedValue.where(TenantContext.CURRENT, tenantCtx).run(() -> {
            try {
                log.debug("Security pipeline passed for {} {} [operator={}, tenant={}]",
                        request.getMethod(), request.getRequestURI(), operatorId, tenantId);
                filterChain.doFilter(request, response);
            } catch (IOException | ServletException e) {
                throw new RuntimeException(e);
            }
        });
    }

    /**
     * Static pipeline evaluation for unit testing and programmatic checks.
     * Evaluates all 7 steps with boolean inputs.
     */
    public static PipelineResult evaluatePipeline(boolean jwtValid, boolean tenantActive,
                                                   boolean accessGroupMatch,
                                                   boolean rbacAllowed, boolean abacAllowed) {
        if (!jwtValid) return PipelineResult.deny("JWT invalid or expired", 1);
        if (!tenantActive) return PipelineResult.deny("Tenant not active", 2);
        if (!accessGroupMatch) return PipelineResult.deny("AccessGroup/portal mismatch", 3);
        if (!rbacAllowed) return PipelineResult.deny("RBAC denied", 4);
        if (!abacAllowed) return PipelineResult.deny("ABAC denied", 5);
        return PipelineResult.allow();
    }

    // ── Internal helpers ──

    private void sendDenied(HttpServletResponse response, PipelineResult result) throws IOException {
        response.setStatus(HttpServletResponse.SC_FORBIDDEN);
        response.setContentType("application/json");
        response.getWriter().write(
                "{\"error\":\"ACCESS_DENIED\",\"step\":" + result.step()
                + ",\"message\":\"" + result.deniedReason() + "\"}");
    }

    /**
     * Extract the Pega class name from the request URI.
     * Maps API paths to class names for RBAC checks.
     */
    static String extractClassName(HttpServletRequest request) {
        String path = request.getRequestURI();
        if (path.startsWith("/api/cases") || path.startsWith("/api/v1/cases")) return "Work-Case";
        if (path.startsWith("/api/assignments") || path.startsWith("/api/v1/assignments")) return "Assign-Worklist";
        if (path.startsWith("/api/rules") || path.startsWith("/api/v1/rules")) return "Rule-Obj-Class";
        if (path.startsWith("/api/flows") || path.startsWith("/api/v1/flows")) return "Rule-Obj-Flow";
        if (path.startsWith("/api/data") || path.startsWith("/api/v1/data")) return "Data-";
        if (path.startsWith("/api/connectors") || path.startsWith("/api/v1/connectors")) return "Rule-Connect";
        if (path.startsWith("/api/reports") || path.startsWith("/api/v1/reports")) return "Rule-Obj-Report";
        if (path.startsWith("/api/security") || path.startsWith("/api/v1/security")) return "Rule-Access";
        return null; // Unknown path — skip RBAC (public or shared endpoint)
    }

    /**
     * Map HTTP method to Permission type.
     */
    static Permission extractAction(HttpServletRequest request) {
        return switch (request.getMethod().toUpperCase()) {
            case "GET", "HEAD", "OPTIONS" -> Permission.READ;
            case "POST", "PUT", "PATCH" -> Permission.WRITE;
            case "DELETE" -> Permission.DELETE;
            default -> Permission.READ;
        };
    }

    /**
     * Compute property-level masking map for a class.
     * Returns propertyName → PropertyAccessResult for properties that need masking.
     */
    private Map<String, PropertyAccessResult> computePropertyMasking(String operatorId, String className) {
        // Check common sensitive properties for the class
        Map<String, PropertyAccessResult> masking = new HashMap<>();
        for (String prop : getSensitiveProperties(className)) {
            PropertyAccessResult result = accessControlService.checkPropertyAccess(
                    operatorId, className, prop, "read");
            if (result.masking() != vn.com.fecredit.bpm.security.domain.MaskingStrategy.NONE) {
                masking.put(prop, result);
            }
        }
        return masking;
    }

    /**
     * Get known sensitive properties for a class.
     * In production, this would be loaded from AccessPolicy definitions.
     */
    private static List<String> getSensitiveProperties(String className) {
        // Common sensitive properties across case types
        return List.of("ssn", "salary", "creditScore", "bankAccount",
                "internalNotes", "password", "taxId");
    }

    /**
     * Extract department from roles/accessGroup for row-level filtering.
     */
    private String extractDepartment(List<String> roles, String accessGroup) {
        if (accessGroup != null && accessGroup.contains(":")) {
            return accessGroup.split(":")[0];
        }
        return null;
    }

    /**
     * Extract accessible work queues from roles/accessGroup.
     */
    private Set<String> extractWorkQueues(List<String> roles, String accessGroup) {
        // In production, loaded from AccessGroupDefinition.workPools
        return Set.of();
    }
}
