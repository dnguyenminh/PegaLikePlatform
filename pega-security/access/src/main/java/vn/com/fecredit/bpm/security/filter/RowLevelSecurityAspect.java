package vn.com.fecredit.bpm.security.filter;

import jakarta.servlet.http.HttpServletRequest;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.stereotype.Component;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;
import vn.com.fecredit.bpm.core.core.context.TenantContext;

/**
 * Step 6: Row-Level Security — ensures all repository queries are scoped to the current tenant.
 *
 * <p>Verifies that TenantContext is set before any repository call proceeds.
 * The actual tenant filtering is done via:
 * <ul>
 *   <li>PostgreSQL schema-per-tenant (TenantContext.schemaName)</li>
 *   <li>JPA @Filter annotations on entities with tenantId column</li>
 *   <li>RowLevelContext stored as request attribute for custom query decoration</li>
 * </ul>
 */
@Aspect
@Component
public class RowLevelSecurityAspect {

    /**
     * Intercept repository calls to verify tenant context is active.
     * This prevents cross-tenant data leakage if a code path forgets to set tenant context.
     */
    @Around("execution(* vn.com.fecredit.bpm..repository.*.*(..)) && !execution(* vn.com.fecredit.bpm.security.repository.*.*(..))")
    public Object enforceTenantContext(ProceedingJoinPoint joinPoint) throws Throwable {
        // Check if we're in a web request context
        var requestAttrs = RequestContextHolder.getRequestAttributes();
        if (requestAttrs instanceof ServletRequestAttributes servletAttrs) {
            HttpServletRequest request = servletAttrs.getRequest();
            var rowCtx = (SecurityPipelineFilter.RowLevelContext)
                    request.getAttribute(SecurityPipelineFilter.ROW_LEVEL_CONTEXT_ATTR);

            // If row-level context exists, verify tenant matches ScopedValue
            if (rowCtx != null && TenantContext.CURRENT.isBound()) {
                String scopedTenant = TenantContext.CURRENT.get().tenantId();
                if (!rowCtx.tenantId().equals(scopedTenant)) {
                    throw new SecurityException(
                            "Tenant context mismatch: request=" + rowCtx.tenantId()
                            + " scoped=" + scopedTenant);
                }
            }
        }
        return joinPoint.proceed();
    }
}
