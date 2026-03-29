package vn.com.fecredit.bpm.app.security;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockFilterChain;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Integration test kiểm tra cô lập dữ liệu giữa 2 tenant.
 * Dùng MockHttpServletRequest để mô phỏng các nguồn tenantId khác nhau.
 */
class TenantIsolationTest {

    private TenantResolutionFilter filter;

    @BeforeEach
    void setUp() {
        filter = new TenantResolutionFilter();
        SecurityContextHolder.clearContext();
    }

    // ──────────────────────────────────────────────────────────────────────
    //  Tenant Resolution — Subdomain
    // ──────────────────────────────────────────────────────────────────────

    @Test
    @DisplayName("Tenant A và Tenant B có subdomain khác nhau → tenantId khác nhau")
    void shouldResolveDifferentTenantsFromSubdomain() throws Exception {
        // Tenant A: tenant-a.antigravity.com
        MockHttpServletRequest requestA = new MockHttpServletRequest();
        requestA.setServerName("tenant-a.antigravity.com");
        MockHttpServletResponse responseA = new MockHttpServletResponse();
        MockFilterChain chainA = new MockFilterChain();

        filter.doFilter(requestA, responseA, chainA);

        assertEquals("tenant-a", requestA.getAttribute("tenantId"),
                "Tenant A phải được resolve từ subdomain");

        // Tenant B: tenant-b.antigravity.com
        MockHttpServletRequest requestB = new MockHttpServletRequest();
        requestB.setServerName("tenant-b.antigravity.com");
        MockHttpServletResponse responseB = new MockHttpServletResponse();
        MockFilterChain chainB = new MockFilterChain();

        filter.doFilter(requestB, responseB, chainB);

        assertEquals("tenant-b", requestB.getAttribute("tenantId"),
                "Tenant B phải được resolve từ subdomain");

        // Đảm bảo 2 tenant khác nhau
        assertNotEquals(
                requestA.getAttribute("tenantId"),
                requestB.getAttribute("tenantId"),
                "Tenant A và Tenant B phải có tenantId khác nhau"
        );
    }

    // ──────────────────────────────────────────────────────────────────────
    //  Tenant Resolution — Header X-Tenant-ID
    // ──────────────────────────────────────────────────────────────────────

    @Test
    @DisplayName("Tenant được xác định qua header X-Tenant-ID")
    void shouldResolveTenantFromHeader() throws Exception {
        MockHttpServletRequest request = new MockHttpServletRequest();
        request.setServerName("localhost"); // Không có subdomain
        request.addHeader("X-Tenant-ID", "acme-corp");

        MockHttpServletResponse response = new MockHttpServletResponse();
        MockFilterChain chain = new MockFilterChain();

        filter.doFilter(request, response, chain);

        assertEquals("acme-corp", request.getAttribute("tenantId"),
                "tenantId phải được lấy từ header X-Tenant-ID");
    }

    @Test
    @DisplayName("Subdomain ưu tiên hơn header X-Tenant-ID")
    void subdomainShouldTakePriorityOverHeader() throws Exception {
        MockHttpServletRequest request = new MockHttpServletRequest();
        request.setServerName("tenant-a.antigravity.com");
        request.addHeader("X-Tenant-ID", "tenant-b"); // Header khác với subdomain

        MockHttpServletResponse response = new MockHttpServletResponse();
        MockFilterChain chain = new MockFilterChain();

        filter.doFilter(request, response, chain);

        assertEquals("tenant-a", request.getAttribute("tenantId"),
                "Subdomain phải ưu tiên hơn header X-Tenant-ID");
    }

    // ──────────────────────────────────────────────────────────────────────
    //  Tenant Resolution — JWT (SecurityContext)
    // ──────────────────────────────────────────────────────────────────────

    @Test
    @DisplayName("Tenant được xác định từ JWT details khi không có subdomain/header")
    void shouldResolveTenantFromJwtDetails() throws Exception {
        // Mô phỏng JwtAuthenticationFilter đã set authentication với tenantId trong details
        var auth = new UsernamePasswordAuthenticationToken("operator1", null, List.of());
        auth.setDetails("jwt-tenant-xyz");
        SecurityContextHolder.getContext().setAuthentication(auth);

        MockHttpServletRequest request = new MockHttpServletRequest();
        request.setServerName("localhost");
        // Không có header X-Tenant-ID

        MockHttpServletResponse response = new MockHttpServletResponse();
        MockFilterChain chain = new MockFilterChain();

        filter.doFilter(request, response, chain);

        assertEquals("jwt-tenant-xyz", request.getAttribute("tenantId"),
                "tenantId phải được lấy từ JWT details khi không có subdomain/header");
    }

    // ──────────────────────────────────────────────────────────────────────
    //  Tenant Isolation — Cô lập dữ liệu
    // ──────────────────────────────────────────────────────────────────────

    @Test
    @DisplayName("Request không có tenant info → tenantId attribute không được set")
    void shouldNotSetTenantIdWhenNoTenantInfo() throws Exception {
        MockHttpServletRequest request = new MockHttpServletRequest();
        request.setServerName("localhost");
        // Không có header, không có JWT

        MockHttpServletResponse response = new MockHttpServletResponse();
        MockFilterChain chain = new MockFilterChain();

        filter.doFilter(request, response, chain);

        assertNull(request.getAttribute("tenantId"),
                "tenantId không được set khi không có thông tin tenant");
    }

    @Test
    @DisplayName("Cô lập: 2 request từ 2 tenant khác nhau không chia sẻ tenantId")
    void twoTenantsDoNotShareTenantId() throws Exception {
        // Request từ Tenant A
        MockHttpServletRequest reqA = new MockHttpServletRequest();
        reqA.setServerName("localhost");
        reqA.addHeader("X-Tenant-ID", "company-a");
        filter.doFilter(reqA, new MockHttpServletResponse(), new MockFilterChain());

        // Request từ Tenant B (request riêng biệt)
        MockHttpServletRequest reqB = new MockHttpServletRequest();
        reqB.setServerName("localhost");
        reqB.addHeader("X-Tenant-ID", "company-b");
        filter.doFilter(reqB, new MockHttpServletResponse(), new MockFilterChain());

        // Mỗi request có tenantId riêng — không bị ô nhiễm chéo
        assertEquals("company-a", reqA.getAttribute("tenantId"));
        assertEquals("company-b", reqB.getAttribute("tenantId"));
        assertNotEquals(reqA.getAttribute("tenantId"), reqB.getAttribute("tenantId"),
                "Hai tenant phải có tenantId hoàn toàn độc lập");
    }

    @Test
    @DisplayName("localhost không được coi là subdomain tenant")
    void localhostShouldNotBeResolvedAsSubdomain() throws Exception {
        MockHttpServletRequest request = new MockHttpServletRequest();
        request.setServerName("localhost");

        MockHttpServletResponse response = new MockHttpServletResponse();
        MockFilterChain chain = new MockFilterChain();

        filter.doFilter(request, response, chain);

        // localhost không có subdomain → tenantId null (không có header/JWT)
        assertNull(request.getAttribute("tenantId"),
                "localhost không được resolve thành tenantId");
    }

    @Test
    @DisplayName("Domain 2 phần (vd: antigravity.com) không được coi là subdomain")
    void twoPartDomainShouldNotBeResolvedAsSubdomain() throws Exception {
        MockHttpServletRequest request = new MockHttpServletRequest();
        request.setServerName("antigravity.com"); // Chỉ 2 phần, không có subdomain

        MockHttpServletResponse response = new MockHttpServletResponse();
        MockFilterChain chain = new MockFilterChain();

        filter.doFilter(request, response, chain);

        assertNull(request.getAttribute("tenantId"),
                "Domain 2 phần không được resolve thành tenantId");
    }
}
