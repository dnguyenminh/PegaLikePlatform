package vn.com.fecredit.bpm.app.security;

import jakarta.servlet.*;
import jakarta.servlet.http.*;
import org.springframework.core.annotation.Order;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

/**
 * Tenant Resolution Filter — xác định tenantId từ subdomain hoặc JWT claim.
 * Chạy trước JwtAuthenticationFilter (Order = 1).
 *
 * <p>Thứ tự ưu tiên:
 * <ol>
 *   <li>Subdomain: tenant1.antigravity.com → tenantId = "tenant1"</li>
 *   <li>Header X-Tenant-ID</li>
 *   <li>JWT claim (được set bởi JwtAuthenticationFilter sau)</li>
 * </ol>
 */
@Component
@Order(1)
public class TenantResolutionFilter extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain chain)
            throws ServletException, IOException {

        // 1. Thử lấy từ subdomain: tenant1.antigravity.com
        String tenantId = extractFromSubdomain(request.getServerName());

        // 2. Fallback: lấy từ header X-Tenant-ID
        if (tenantId == null) {
            tenantId = request.getHeader("X-Tenant-ID");
        }

        // 3. Fallback: lấy từ JWT (sẽ được set bởi JwtAuthenticationFilter sau)
        if (tenantId == null) {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            if (auth != null && auth.getDetails() instanceof String details) {
                tenantId = details;
            }
        }

        if (tenantId != null) {
            request.setAttribute("tenantId", tenantId);
        }

        chain.doFilter(request, response);
    }

    /**
     * Trích xuất tenantId từ subdomain.
     * Ví dụ: "tenant1.antigravity.com" → "tenant1"
     * Trả về null nếu không phải subdomain hợp lệ.
     */
    private String extractFromSubdomain(String serverName) {
        if (serverName == null || serverName.equals("localhost")) return null;
        String[] parts = serverName.split("\\.");
        if (parts.length >= 3) return parts[0]; // tenant1.antigravity.com
        return null;
    }
}
