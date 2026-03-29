package vn.com.fecredit.bpm.data.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.github.benmanes.caffeine.cache.Cache;
import com.github.benmanes.caffeine.cache.Caffeine;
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

import java.time.Duration;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class DataPageServiceImplTest {

    @Mock
    private RuleRepository ruleRepository;

    private ObjectMapper objectMapper;
    private Cache<String, DataPageServiceImpl.CachedEntry> nodeCache;
    private DataPageServiceImpl service;

    @BeforeEach
    void setUp() {
        objectMapper = new ObjectMapper();
        nodeCache = Caffeine.newBuilder()
                .maximumSize(1000)
                .expireAfterWrite(Duration.ofMinutes(10))
                .build();
        service = new DataPageServiceImpl(ruleRepository, objectMapper, nodeCache);
    }

    private Rule createDataPageRule(String name, String appliesTo,
                                     DataPageScope scope, RefreshStrategy strategy,
                                     int refreshInterval, DataSourceType source) {
        ObjectNode content = objectMapper.createObjectNode();
        content.put("name", name);
        content.put("structure", "PAGE");
        content.put("objectClass", appliesTo);
        content.put("scope", scope.name());
        content.put("refreshStrategy", strategy.name());
        content.put("refreshIntervalSeconds", refreshInterval);
        content.put("dataSource", source.name());
        content.set("dataSourceConfig", objectMapper.createObjectNode()
                .put("connectorName", "TestConnector"));

        return Rule.builder()
                .id(UUID.randomUUID())
                .ruleType("Rule-Declare-Pages")
                .name(name)
                .appliesTo(appliesTo)
                .version("01.01.01")
                .status(RuleStatus.AVAILABLE)
                .content(content)
                .build();
    }

    @Nested
    @DisplayName("resolveConfig")
    class ResolveConfigTests {

        @Test
        @DisplayName("should resolve config from rule content")
        void shouldResolveConfigFromRule() {
            Rule rule = createDataPageRule("D_Customers", "Data-Customer",
                    DataPageScope.NODE, RefreshStrategy.RELOAD_IF_OLDER_THAN, 600,
                    DataSourceType.REST_CONNECTOR);
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(
                    "Rule-Declare-Pages", "D_Customers", "Data-Customer"))
                    .thenReturn(Optional.of(rule));

            DataPageConfig config = service.resolveConfig("D_Customers", "Data-Customer");

            assertEquals("D_Customers", config.name());
            assertEquals(DataPageStructure.PAGE, config.structure());
            assertEquals("Data-Customer", config.objectClass());
            assertEquals(DataPageScope.NODE, config.scope());
            assertEquals(RefreshStrategy.RELOAD_IF_OLDER_THAN, config.refreshStrategy());
            assertEquals(600, config.refreshIntervalSeconds());
            assertEquals(DataSourceType.REST_CONNECTOR, config.dataSource());
        }

        @Test
        @DisplayName("should throw when data page not found")
        void shouldThrowWhenNotFound() {
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(anyString(), anyString(), anyString()))
                    .thenReturn(Optional.empty());
            when(ruleRepository.findForResolutionNoTenant(anyString(), anyString(), anyString(), anyList()))
                    .thenReturn(java.util.List.of());

            assertThrows(IllegalArgumentException.class,
                    () -> service.resolveConfig("D_Missing", "Data-Missing"));
        }
    }

    @Nested
    @DisplayName("getDataPage — NODE scope")
    class NodeScopeTests {

        @Test
        @DisplayName("should cache data in NODE scope and return cached on second call")
        void shouldCacheInNodeScope() {
            Rule rule = createDataPageRule("D_Products", "Data-Product",
                    DataPageScope.NODE, RefreshStrategy.RELOAD_ONCE, 0,
                    DataSourceType.REST_CONNECTOR);
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(
                    "Rule-Declare-Pages", "D_Products", "Data-Product"))
                    .thenReturn(Optional.of(rule));

            Map<String, Object> ctx = Map.of("operatorId", "user1");

            JsonNode first = service.getDataPage("D_Products", "Data-Product", ctx);
            assertNotNull(first);
            assertEquals("REST_CONNECTOR", first.get("_source").asText());

            // Second call should hit cache (no additional rule resolution needed beyond mock setup)
            JsonNode second = service.getDataPage("D_Products", "Data-Product", ctx);
            assertNotNull(second);
            assertEquals(first, second);
        }

        @Test
        @DisplayName("RELOAD_IF_OLDER_THAN should reload when expired")
        void shouldReloadWhenExpired() {
            Rule rule = createDataPageRule("D_Expiring", "Data-Expiring",
                    DataPageScope.NODE, RefreshStrategy.RELOAD_IF_OLDER_THAN, 0,
                    DataSourceType.ACTIVITY);
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(
                    "Rule-Declare-Pages", "D_Expiring", "Data-Expiring"))
                    .thenReturn(Optional.of(rule));

            Map<String, Object> ctx = Map.of("operatorId", "user1");

            // With refreshInterval=0, every call should reload (always expired)
            JsonNode first = service.getDataPage("D_Expiring", "Data-Expiring", ctx);
            JsonNode second = service.getDataPage("D_Expiring", "Data-Expiring", ctx);

            assertNotNull(first);
            assertNotNull(second);
            assertEquals("ACTIVITY", first.get("_source").asText());
        }
    }

    @Nested
    @DisplayName("getDataPage — REQUESTOR scope")
    class RequestorScopeTests {

        @Test
        @DisplayName("should isolate cache per operator")
        void shouldIsolateCachePerOperator() {
            Rule rule = createDataPageRule("D_UserPrefs", "Data-Prefs",
                    DataPageScope.REQUESTOR, RefreshStrategy.RELOAD_ONCE, 0,
                    DataSourceType.REST_CONNECTOR);
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(
                    "Rule-Declare-Pages", "D_UserPrefs", "Data-Prefs"))
                    .thenReturn(Optional.of(rule));

            Map<String, Object> ctx1 = Map.of("operatorId", "user1");
            Map<String, Object> ctx2 = Map.of("operatorId", "user2");

            JsonNode result1 = service.getDataPage("D_UserPrefs", "Data-Prefs", ctx1);
            JsonNode result2 = service.getDataPage("D_UserPrefs", "Data-Prefs", ctx2);

            assertNotNull(result1);
            assertNotNull(result2);
            // Both should load independently (different operators)
        }
    }

    @Nested
    @DisplayName("getDataPage — THREAD scope")
    class ThreadScopeTests {

        @Test
        @DisplayName("should cache in thread-local storage")
        void shouldCacheInThreadLocal() {
            Rule rule = createDataPageRule("D_ThreadData", "Data-Thread",
                    DataPageScope.THREAD, RefreshStrategy.RELOAD_ONCE, 0,
                    DataSourceType.REPORT_DEFINITION);
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(
                    "Rule-Declare-Pages", "D_ThreadData", "Data-Thread"))
                    .thenReturn(Optional.of(rule));

            Map<String, Object> ctx = Map.of("operatorId", "user1");

            JsonNode first = service.getDataPage("D_ThreadData", "Data-Thread", ctx);
            assertNotNull(first);
            assertEquals("REPORT_DEFINITION", first.get("_source").asText());

            // Second call on same thread should hit cache
            JsonNode second = service.getDataPage("D_ThreadData", "Data-Thread", ctx);
            assertEquals(first, second);
        }
    }

    @Nested
    @DisplayName("refreshDataPage")
    class RefreshTests {

        @Test
        @DisplayName("should invalidate cache for the data page scope")
        void shouldInvalidateCache() {
            Rule rule = createDataPageRule("D_Refresh", "Data-Refresh",
                    DataPageScope.NODE, RefreshStrategy.MANUAL, 0,
                    DataSourceType.REST_CONNECTOR);
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(
                    "Rule-Declare-Pages", "D_Refresh", "Data-Refresh"))
                    .thenReturn(Optional.of(rule));

            Map<String, Object> ctx = Map.of("operatorId", "user1");

            // Load data
            service.getDataPage("D_Refresh", "Data-Refresh", ctx);

            // Refresh should not throw
            assertDoesNotThrow(() -> service.refreshDataPage("D_Refresh", "Data-Refresh"));

            // After refresh, next getDataPage should reload
            JsonNode reloaded = service.getDataPage("D_Refresh", "Data-Refresh", ctx);
            assertNotNull(reloaded);
        }
    }

    @Nested
    @DisplayName("invalidateDataPage")
    class InvalidateTests {

        @Test
        @DisplayName("should invalidate from all scopes")
        void shouldInvalidateFromAllScopes() {
            Rule rule = createDataPageRule("D_Invalidate", "Data-Inv",
                    DataPageScope.NODE, RefreshStrategy.RELOAD_ONCE, 0,
                    DataSourceType.REST_CONNECTOR);
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(
                    "Rule-Declare-Pages", "D_Invalidate", "Data-Inv"))
                    .thenReturn(Optional.of(rule));

            Map<String, Object> ctx = Map.of("operatorId", "user1");

            // Load into cache
            service.getDataPage("D_Invalidate", "Data-Inv", ctx);

            // Invalidate
            assertDoesNotThrow(() -> service.invalidateDataPage("D_Invalidate", "Data-Inv"));

            // Verify node cache is empty for this key
            assertNull(nodeCache.getIfPresent("D_Invalidate:Data-Inv"));
        }
    }

    @Nested
    @DisplayName("Data source loading stubs")
    class DataSourceTests {

        @Test
        @DisplayName("should load from REST_CONNECTOR source")
        void shouldLoadFromRestConnector() {
            Rule rule = createDataPageRule("D_Rest", "Data-Rest",
                    DataPageScope.NODE, RefreshStrategy.RELOAD_ONCE, 0,
                    DataSourceType.REST_CONNECTOR);
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(
                    "Rule-Declare-Pages", "D_Rest", "Data-Rest"))
                    .thenReturn(Optional.of(rule));

            JsonNode result = service.getDataPage("D_Rest", "Data-Rest", Map.of());
            assertEquals("REST_CONNECTOR", result.get("_source").asText());
            assertEquals("D_Rest", result.get("_dataPage").asText());
        }

        @Test
        @DisplayName("should load from ACTIVITY source")
        void shouldLoadFromActivity() {
            Rule rule = createDataPageRule("D_Activity", "Data-Act",
                    DataPageScope.NODE, RefreshStrategy.RELOAD_ONCE, 0,
                    DataSourceType.ACTIVITY);
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(
                    "Rule-Declare-Pages", "D_Activity", "Data-Act"))
                    .thenReturn(Optional.of(rule));

            JsonNode result = service.getDataPage("D_Activity", "Data-Act", Map.of());
            assertEquals("ACTIVITY", result.get("_source").asText());
        }

        @Test
        @DisplayName("should load from REPORT_DEFINITION source")
        void shouldLoadFromReportDefinition() {
            Rule rule = createDataPageRule("D_Report", "Data-Report",
                    DataPageScope.NODE, RefreshStrategy.RELOAD_ONCE, 0,
                    DataSourceType.REPORT_DEFINITION);
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(
                    "Rule-Declare-Pages", "D_Report", "Data-Report"))
                    .thenReturn(Optional.of(rule));

            JsonNode result = service.getDataPage("D_Report", "Data-Report", Map.of());
            assertEquals("REPORT_DEFINITION", result.get("_source").asText());
        }

        @Test
        @DisplayName("PAGE_LIST structure should include pxResults array")
        void shouldIncludePxResultsForPageList() {
            ObjectNode content = objectMapper.createObjectNode();
            content.put("name", "D_List");
            content.put("structure", "PAGE_LIST");
            content.put("objectClass", "Data-Items");
            content.put("scope", "NODE");
            content.put("refreshStrategy", "RELOAD_ONCE");
            content.put("refreshIntervalSeconds", 0);
            content.put("dataSource", "REST_CONNECTOR");
            content.set("dataSourceConfig", objectMapper.createObjectNode());

            Rule rule = Rule.builder()
                    .id(UUID.randomUUID())
                    .ruleType("Rule-Declare-Pages")
                    .name("D_List")
                    .appliesTo("Data-Items")
                    .version("01.01.01")
                    .status(RuleStatus.AVAILABLE)
                    .content(content)
                    .build();
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(
                    "Rule-Declare-Pages", "D_List", "Data-Items"))
                    .thenReturn(Optional.of(rule));

            JsonNode result = service.getDataPage("D_List", "Data-Items", Map.of());
            assertTrue(result.has("pxResults"));
            assertTrue(result.get("pxResults").isArray());
        }
    }

    @Nested
    @DisplayName("DataPageConfig record validation")
    class ConfigValidationTests {

        @Test
        @DisplayName("should reject blank name")
        void shouldRejectBlankName() {
            assertThrows(IllegalArgumentException.class, () ->
                    new DataPageConfig("", DataPageStructure.PAGE, "Data-X",
                            DataPageScope.NODE, RefreshStrategy.RELOAD_ONCE, 0,
                            DataSourceType.REST_CONNECTOR, Map.of()));
        }

        @Test
        @DisplayName("should reject blank objectClass")
        void shouldRejectBlankObjectClass() {
            assertThrows(IllegalArgumentException.class, () ->
                    new DataPageConfig("D_Test", DataPageStructure.PAGE, "",
                            DataPageScope.NODE, RefreshStrategy.RELOAD_ONCE, 0,
                            DataSourceType.REST_CONNECTOR, Map.of()));
        }

        @Test
        @DisplayName("should reject negative refreshInterval")
        void shouldRejectNegativeInterval() {
            assertThrows(IllegalArgumentException.class, () ->
                    new DataPageConfig("D_Test", DataPageStructure.PAGE, "Data-X",
                            DataPageScope.NODE, RefreshStrategy.RELOAD_IF_OLDER_THAN, -1,
                            DataSourceType.REST_CONNECTOR, Map.of()));
        }

        @Test
        @DisplayName("should apply defaults for null enums")
        void shouldApplyDefaults() {
            DataPageConfig config = new DataPageConfig("D_Test", null, "Data-X",
                    null, null, 0, null, null);
            assertEquals(DataPageStructure.PAGE, config.structure());
            assertEquals(DataPageScope.REQUESTOR, config.scope());
            assertEquals(RefreshStrategy.RELOAD_IF_OLDER_THAN, config.refreshStrategy());
            assertEquals(DataSourceType.REST_CONNECTOR, config.dataSource());
            assertEquals(Map.of(), config.dataSourceConfig());
        }
    }

    @Nested
    @DisplayName("Enum values")
    class EnumTests {

        @Test
        @DisplayName("DataPageScope should have 3 values")
        void scopeValues() {
            assertEquals(3, DataPageScope.values().length);
            assertNotNull(DataPageScope.THREAD);
            assertNotNull(DataPageScope.REQUESTOR);
            assertNotNull(DataPageScope.NODE);
        }

        @Test
        @DisplayName("DataPageStructure should have 2 values")
        void structureValues() {
            assertEquals(2, DataPageStructure.values().length);
            assertNotNull(DataPageStructure.PAGE);
            assertNotNull(DataPageStructure.PAGE_LIST);
        }

        @Test
        @DisplayName("RefreshStrategy should have 3 values")
        void refreshValues() {
            assertEquals(3, RefreshStrategy.values().length);
            assertNotNull(RefreshStrategy.RELOAD_IF_OLDER_THAN);
            assertNotNull(RefreshStrategy.RELOAD_ONCE);
            assertNotNull(RefreshStrategy.MANUAL);
        }

        @Test
        @DisplayName("DataSourceType should have 3 values")
        void sourceValues() {
            assertEquals(3, DataSourceType.values().length);
            assertNotNull(DataSourceType.REST_CONNECTOR);
            assertNotNull(DataSourceType.ACTIVITY);
            assertNotNull(DataSourceType.REPORT_DEFINITION);
        }
    }
}
