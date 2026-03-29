package vn.com.fecredit.bpm.integration.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;
import vn.com.fecredit.bpm.integration.domain.integration.ServiceRestDefinition;
import vn.com.fecredit.bpm.integration.domain.integration.ServiceRestDefinition.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

/**
 * Unit tests for ServiceRestServiceImpl.
 * Tests resolve, invoke, and listServices for Rule-Service-REST.
 */
@ExtendWith(MockitoExtension.class)
class ServiceRestServiceImplTest {

    @Mock
    private RuleRepository ruleRepository;

    private final ObjectMapper objectMapper = new ObjectMapper();
    private ServiceRestServiceImpl service;

    @BeforeEach
    void setUp() {
        service = new ServiceRestServiceImpl(ruleRepository, objectMapper);
    }

    // ── Helpers ────────────────────────────────────────────────────────────

    private Rule buildServiceRule(ObjectNode content) {
        Rule rule = new Rule();
        rule.setId(UUID.randomUUID());
        rule.setRuleType("Rule-Service-REST");
        rule.setName("LoanServices.CreateLoan");
        rule.setAppliesTo("LoanServices");
        rule.setVersion("01.01.01");
        rule.setStatus(RuleStatus.AVAILABLE);
        rule.setContent(content);
        rule.setTenantId(UUID.randomUUID());
        rule.setCreatedBy("test");
        return rule;
    }

    private ObjectNode serviceContent() {
        ObjectNode content = objectMapper.createObjectNode();
        content.put("servicePackage", "LoanServices");
        content.put("serviceVersion", "v1");
        content.put("serviceName", "CreateLoan");
        content.put("basePath", "/api/v1/loans");
        content.put("httpMethod", "POST");
        content.put("consumes", "APPLICATION_JSON");
        content.put("produces", "APPLICATION_JSON");
        content.put("primaryPageClass", "Work-Loan");
        content.put("executionActivity", "CreateLoanActivity");
        content.put("authentication", "BEARER");
        content.put("description", "Create a new loan application");
        return content;
    }

    private ObjectNode serviceContentWithRateLimiting() {
        ObjectNode content = serviceContent();
        ObjectNode rl = objectMapper.createObjectNode();
        rl.put("requestsPerMinute", 100);
        rl.put("burstSize", 20);
        content.set("rateLimiting", rl);

        ArrayNode privileges = objectMapper.createArrayNode();
        privileges.add("LoanCreate");
        privileges.add("LoanAdmin");
        content.set("requiredPrivileges", privileges);
        return content;
    }

    // ── resolveService tests ───────────────────────────────────────────────

    @Nested
    @DisplayName("resolveService")
    class ResolveServiceTests {

        @Test
        @DisplayName("should resolve service by package, version, and name")
        void resolveExistingService() {
            ObjectNode content = serviceContent();
            Rule rule = buildServiceRule(content);

            when(ruleRepository.findForResolutionNoTenant(
                    eq("Rule-Service-REST"),
                    eq("LoanServices.CreateLoan"),
                    eq("LoanServices"),
                    anyList()))
                    .thenReturn(List.of(rule));

            Optional<ServiceRestDefinition> result =
                    service.resolveService("LoanServices", "v1", "CreateLoan");

            assertThat(result).isPresent();
            ServiceRestDefinition def = result.get();
            assertThat(def.servicePackage()).isEqualTo("LoanServices");
            assertThat(def.serviceVersion()).isEqualTo("v1");
            assertThat(def.serviceName()).isEqualTo("CreateLoan");
            assertThat(def.basePath()).isEqualTo("/api/v1/loans");
            assertThat(def.httpMethod()).isEqualTo(HttpMethod.POST);
            assertThat(def.primaryPageClass()).isEqualTo("Work-Loan");
            assertThat(def.executionActivity()).isEqualTo("CreateLoanActivity");
            assertThat(def.authentication()).isEqualTo(AuthenticationType.BEARER);
        }

        @Test
        @DisplayName("should return empty when service not found")
        void resolveNonExistentService() {
            when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), anyList()))
                    .thenReturn(List.of());

            Optional<ServiceRestDefinition> result =
                    service.resolveService("Unknown", "v1", "Missing");

            assertThat(result).isEmpty();
        }

        @Test
        @DisplayName("should filter by version when specified")
        void resolveWithVersionFilter() {
            ObjectNode contentV1 = serviceContent();
            contentV1.put("serviceVersion", "v1");
            Rule ruleV1 = buildServiceRule(contentV1);

            ObjectNode contentV2 = serviceContent();
            contentV2.put("serviceVersion", "v2");
            Rule ruleV2 = buildServiceRule(contentV2);

            when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), anyList()))
                    .thenReturn(List.of(ruleV2, ruleV1));

            // Request v1 specifically — v2 is first in list but should be skipped
            Optional<ServiceRestDefinition> result =
                    service.resolveService("LoanServices", "v1", "CreateLoan");

            assertThat(result).isPresent();
            assertThat(result.get().serviceVersion()).isEqualTo("v1");
        }

        @Test
        @DisplayName("should parse rate limiting and privileges")
        void resolveWithRateLimitingAndPrivileges() {
            ObjectNode content = serviceContentWithRateLimiting();
            Rule rule = buildServiceRule(content);

            when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), anyList()))
                    .thenReturn(List.of(rule));

            Optional<ServiceRestDefinition> result =
                    service.resolveService("LoanServices", "v1", "CreateLoan");

            assertThat(result).isPresent();
            ServiceRestDefinition def = result.get();
            assertThat(def.rateLimiting()).isNotNull();
            assertThat(def.rateLimiting().requestsPerMinute()).isEqualTo(100);
            assertThat(def.rateLimiting().burstSize()).isEqualTo(20);
            assertThat(def.requiredPrivileges()).containsExactly("LoanCreate", "LoanAdmin");
        }
    }

    // ── invoke tests ───────────────────────────────────────────────────────

    @Nested
    @DisplayName("invoke")
    class InvokeTests {

        @Test
        @DisplayName("should invoke service and return 200 with response data")
        void invokeSuccess() {
            ObjectNode content = serviceContent();
            Rule rule = buildServiceRule(content);

            when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), anyList()))
                    .thenReturn(List.of(rule));

            ObjectNode requestBody = objectMapper.createObjectNode();
            requestBody.put("loanAmount", 50000);
            requestBody.put("applicantName", "John Doe");

            ServiceRestResponse response = service.invoke(
                    "LoanServices", "v1", "CreateLoan",
                    requestBody, Map.of());

            assertThat(response.statusCode()).isEqualTo(200);
            assertThat(response.serviceName()).isEqualTo("CreateLoan");
            assertThat(response.responseData().get("status").asText()).isEqualTo("success");
            assertThat(response.responseData().get("executionActivity").asText()).isEqualTo("CreateLoanActivity");
            assertThat(response.responseData().get("data").get("loanAmount").asInt()).isEqualTo(50000);
            assertThat(response.headers()).containsKey("Content-Type");
            assertThat(response.headers().get("X-Service-Name")).isEqualTo("CreateLoan");
        }

        @Test
        @DisplayName("should return 404 when service not found")
        void invokeNotFound() {
            when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), anyList()))
                    .thenReturn(List.of());

            ServiceRestResponse response = service.invoke(
                    "Unknown", "v1", "Missing", null, Map.of());

            assertThat(response.statusCode()).isEqualTo(404);
            assertThat(response.responseData().get("error").asText()).isEqualTo("Service not found");
        }

        @Test
        @DisplayName("should return 405 when HTTP method does not match")
        void invokeMethodNotAllowed() {
            ObjectNode content = serviceContent();
            content.put("httpMethod", "POST");
            Rule rule = buildServiceRule(content);

            when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), anyList()))
                    .thenReturn(List.of(rule));

            ServiceRestResponse response = service.invoke(
                    "LoanServices", "v1", "CreateLoan",
                    null, Map.of("X-HTTP-Method", "GET"));

            assertThat(response.statusCode()).isEqualTo(405);
            assertThat(response.responseData().get("error").asText()).isEqualTo("Method not allowed");
            assertThat(response.responseData().get("expected").asText()).isEqualTo("POST");
            assertThat(response.responseData().get("received").asText()).isEqualTo("GET");
        }

        @Test
        @DisplayName("should handle null request body gracefully")
        void invokeWithNullBody() {
            ObjectNode content = serviceContent();
            Rule rule = buildServiceRule(content);

            when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), anyList()))
                    .thenReturn(List.of(rule));

            ServiceRestResponse response = service.invoke(
                    "LoanServices", "v1", "CreateLoan",
                    null, Map.of());

            assertThat(response.statusCode()).isEqualTo(200);
            assertThat(response.responseData().get("data")).isNotNull();
        }
    }

    // ── listServices tests ─────────────────────────────────────────────────

    @Nested
    @DisplayName("listServices")
    class ListServicesTests {

        @Test
        @DisplayName("should list all available services")
        void listAvailableServices() {
            ObjectNode content1 = serviceContent();
            Rule rule1 = buildServiceRule(content1);
            rule1.setStatus(RuleStatus.AVAILABLE);

            ObjectNode content2 = serviceContent();
            content2.put("serviceName", "GetLoan");
            content2.put("httpMethod", "GET");
            Rule rule2 = buildServiceRule(content2);
            rule2.setStatus(RuleStatus.CHECKED_IN);

            when(ruleRepository.findByRuleType("Rule-Service-REST"))
                    .thenReturn(List.of(rule1, rule2));

            List<ServiceRestDefinition> services = service.listServices();

            assertThat(services).hasSize(2);
            assertThat(services.get(0).serviceName()).isEqualTo("CreateLoan");
            assertThat(services.get(1).serviceName()).isEqualTo("GetLoan");
        }

        @Test
        @DisplayName("should exclude DRAFT and WITHDRAWN services")
        void listExcludesDraftAndWithdrawn() {
            ObjectNode content = serviceContent();
            Rule draftRule = buildServiceRule(content);
            draftRule.setStatus(RuleStatus.DRAFT);

            Rule withdrawnRule = buildServiceRule(content);
            withdrawnRule.setStatus(RuleStatus.WITHDRAWN);

            Rule availableRule = buildServiceRule(content);
            availableRule.setStatus(RuleStatus.AVAILABLE);

            when(ruleRepository.findByRuleType("Rule-Service-REST"))
                    .thenReturn(List.of(draftRule, withdrawnRule, availableRule));

            List<ServiceRestDefinition> services = service.listServices();

            assertThat(services).hasSize(1);
        }
    }

    // ── Record and definition tests ────────────────────────────────────────

    @Nested
    @DisplayName("ServiceRestDefinition record")
    class DefinitionRecordTests {

        @Test
        @DisplayName("should correctly parse all HTTP methods")
        void parseAllHttpMethods() {
            for (String method : List.of("GET", "POST", "PUT", "PATCH", "DELETE")) {
                ObjectNode content = serviceContent();
                content.put("httpMethod", method);
                Rule rule = buildServiceRule(content);

                ServiceRestDefinition def = service.toServiceDefinition(rule);
                assertThat(def.httpMethod().name()).isEqualTo(method);
            }
        }

        @Test
        @DisplayName("should default to POST for unknown HTTP method")
        void defaultHttpMethod() {
            ObjectNode content = serviceContent();
            content.put("httpMethod", "INVALID");
            Rule rule = buildServiceRule(content);

            ServiceRestDefinition def = service.toServiceDefinition(rule);
            assertThat(def.httpMethod()).isEqualTo(HttpMethod.POST);
        }

        @Test
        @DisplayName("should parse all authentication types")
        void parseAllAuthTypes() {
            for (String auth : List.of("NONE", "BASIC", "BEARER", "OAUTH2", "API_KEY")) {
                ObjectNode content = serviceContent();
                content.put("authentication", auth);
                Rule rule = buildServiceRule(content);

                ServiceRestDefinition def = service.toServiceDefinition(rule);
                assertThat(def.authentication().name()).isEqualTo(auth);
            }
        }

        @Test
        @DisplayName("should default to NONE for unknown auth type")
        void defaultAuthType() {
            ObjectNode content = serviceContent();
            content.put("authentication", "UNKNOWN_AUTH");
            Rule rule = buildServiceRule(content);

            ServiceRestDefinition def = service.toServiceDefinition(rule);
            assertThat(def.authentication()).isEqualTo(AuthenticationType.NONE);
        }

        @Test
        @DisplayName("should handle missing optional fields gracefully")
        void handleMissingOptionalFields() {
            ObjectNode content = objectMapper.createObjectNode();
            content.put("serviceName", "MinimalService");
            content.put("httpMethod", "GET");
            Rule rule = buildServiceRule(content);

            ServiceRestDefinition def = service.toServiceDefinition(rule);
            assertThat(def.serviceName()).isEqualTo("MinimalService");
            assertThat(def.requestDataTransform()).isNull();
            assertThat(def.responseDataTransform()).isNull();
            assertThat(def.requiredPrivileges()).isEmpty();
            assertThat(def.rateLimiting()).isNull();
        }
    }

    // ── buildRuleName tests ────────────────────────────────────────────────

    @Nested
    @DisplayName("buildRuleName")
    class BuildRuleNameTests {

        @Test
        @DisplayName("should combine package and name with dot separator")
        void buildWithPackage() {
            assertThat(service.buildRuleName("LoanServices", "CreateLoan"))
                    .isEqualTo("LoanServices.CreateLoan");
        }

        @Test
        @DisplayName("should return just name when package is null or blank")
        void buildWithoutPackage() {
            assertThat(service.buildRuleName(null, "CreateLoan")).isEqualTo("CreateLoan");
            assertThat(service.buildRuleName("", "CreateLoan")).isEqualTo("CreateLoan");
        }
    }
}
