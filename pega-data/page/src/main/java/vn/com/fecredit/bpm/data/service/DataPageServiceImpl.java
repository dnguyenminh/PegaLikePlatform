package vn.com.fecredit.bpm.data.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.github.benmanes.caffeine.cache.Cache;
import com.github.benmanes.caffeine.cache.Caffeine;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.repository.RuleRepository;

import java.time.Duration;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Implementation of {@link DataPageService} with scope-aware caching.
 * <p>
 * Cache storage per scope:
 * <ul>
 *   <li>NODE — Caffeine cache (shared across all users)</li>
 *   <li>REQUESTOR — ConcurrentHashMap keyed by operatorId</li>
 *   <li>THREAD — ThreadLocal (per virtual thread)</li>
 * </ul>
 */
@Service
public class DataPageServiceImpl implements DataPageService {

    private static final Logger log = LoggerFactory.getLogger(DataPageServiceImpl.class);
    private static final String RULE_TYPE_DATA_PAGE = "Rule-Declare-Pages";

    private final RuleRepository ruleRepository;
    private final ObjectMapper objectMapper;

    // NODE scope — Caffeine cache shared across all users
    private final Cache<String, CachedEntry> nodeCache;

    // REQUESTOR scope — per-operator cache
    private final ConcurrentHashMap<String, ConcurrentHashMap<String, CachedEntry>> requestorCache =
            new ConcurrentHashMap<>();

    // THREAD scope — ThreadLocal per virtual thread
    private final ThreadLocal<ConcurrentHashMap<String, CachedEntry>> threadCache =
            ThreadLocal.withInitial(ConcurrentHashMap::new);

    @org.springframework.beans.factory.annotation.Autowired
    public DataPageServiceImpl(RuleRepository ruleRepository, ObjectMapper objectMapper) {
        this.ruleRepository = ruleRepository;
        this.objectMapper = objectMapper;
        this.nodeCache = Caffeine.newBuilder()
                .maximumSize(10_000)
                .expireAfterWrite(Duration.ofMinutes(30))
                .build();
    }

    // Visible for testing
    DataPageServiceImpl(RuleRepository ruleRepository, ObjectMapper objectMapper,
                        Cache<String, CachedEntry> nodeCache) {
        this.ruleRepository = ruleRepository;
        this.objectMapper = objectMapper;
        this.nodeCache = nodeCache;
    }

    @Override
    public JsonNode getDataPage(String name, String className, Map<String, Object> context) {
        DataPageConfig config = resolveConfig(name, className);
        String cacheKey = buildCacheKey(name, className);
        String operatorId = extractOperatorId(context);

        CachedEntry cached = getCachedEntry(config.scope(), cacheKey, operatorId);

        if (cached != null && !isExpired(cached, config)) {
            log.debug("Data page cache hit: {} [scope={}]", name, config.scope());
            return cached.data();
        }

        // Load fresh data from source
        JsonNode data = loadFromSource(config, context);

        // Store in appropriate cache
        putCachedEntry(config.scope(), cacheKey, operatorId, new CachedEntry(data, Instant.now()));

        log.info("Data page loaded: {} [scope={}, strategy={}]", name, config.scope(), config.refreshStrategy());
        return data;
    }

    @Override
    public void refreshDataPage(String name, String className) {
        DataPageConfig config = resolveConfig(name, className);
        String cacheKey = buildCacheKey(name, className);

        // Invalidate from all scopes then let next getDataPage reload
        invalidateFromScope(config.scope(), cacheKey);
        log.info("Data page refreshed (invalidated for reload): {} [scope={}]", name, config.scope());
    }

    @Override
    public void invalidateDataPage(String name, String className) {
        String cacheKey = buildCacheKey(name, className);

        // Invalidate from ALL scopes
        nodeCache.invalidate(cacheKey);
        requestorCache.values().forEach(map -> map.remove(cacheKey));
        threadCache.get().remove(cacheKey);

        log.info("Data page invalidated from all scopes: {}", name);
    }

    // ── Cache operations per scope ──────────────────────────────────────

    private CachedEntry getCachedEntry(DataPageScope scope, String cacheKey, String operatorId) {
        return switch (scope) {
            case NODE -> nodeCache.getIfPresent(cacheKey);
            case REQUESTOR -> {
                var operatorMap = requestorCache.get(operatorId);
                yield operatorMap != null ? operatorMap.get(cacheKey) : null;
            }
            case THREAD -> threadCache.get().get(cacheKey);
        };
    }

    private void putCachedEntry(DataPageScope scope, String cacheKey, String operatorId, CachedEntry entry) {
        switch (scope) {
            case NODE -> nodeCache.put(cacheKey, entry);
            case REQUESTOR -> requestorCache
                    .computeIfAbsent(operatorId, k -> new ConcurrentHashMap<>())
                    .put(cacheKey, entry);
            case THREAD -> threadCache.get().put(cacheKey, entry);
        }
    }

    private void invalidateFromScope(DataPageScope scope, String cacheKey) {
        switch (scope) {
            case NODE -> nodeCache.invalidate(cacheKey);
            case REQUESTOR -> requestorCache.values().forEach(map -> map.remove(cacheKey));
            case THREAD -> threadCache.get().remove(cacheKey);
        }
    }

    // ── Expiration check ────────────────────────────────────────────────

    private boolean isExpired(CachedEntry entry, DataPageConfig config) {
        return switch (config.refreshStrategy()) {
            case RELOAD_ONCE -> false; // never expires
            case MANUAL -> false;      // only expires on explicit refresh
            case RELOAD_IF_OLDER_THAN -> {
                int ttl = config.refreshIntervalSeconds();
                if (ttl <= 0) yield true; // always reload if interval is 0
                yield Instant.now().isAfter(entry.loadedAt().plusSeconds(ttl));
            }
        };
    }

    // ── Rule resolution ─────────────────────────────────────────────────

    DataPageConfig resolveConfig(String name, String className) {
        // Try exact match first (ruleType + name + appliesTo)
        Optional<Rule> ruleOpt = ruleRepository.findByRuleTypeAndNameAndAppliesTo(
                RULE_TYPE_DATA_PAGE, name, className);

        if (ruleOpt.isEmpty()) {
            // Fallback: search all rules for this ruleType + appliesTo, pick by name from content
            List<Rule> candidates = ruleRepository.findForResolutionNoTenant(
                    RULE_TYPE_DATA_PAGE, name, className,
                    List.of(vn.com.fecredit.bpm.core.domain.RuleStatus.AVAILABLE,
                            vn.com.fecredit.bpm.core.domain.RuleStatus.CHECKED_IN));
            if (!candidates.isEmpty()) {
                ruleOpt = Optional.of(candidates.getFirst());
            }
        }

        if (ruleOpt.isEmpty()) {
            throw new IllegalArgumentException("Data page not found: " + name + " for class " + className);
        }

        return parseConfig(ruleOpt.get());
    }

    private DataPageConfig parseConfig(Rule rule) {
        JsonNode content = rule.getContent();

        String name = getTextOrDefault(content, "name", rule.getName());
        DataPageStructure structure = parseEnum(DataPageStructure.class,
                getTextOrDefault(content, "structure", "PAGE"));
        String objectClass = getTextOrDefault(content, "objectClass", rule.getAppliesTo());
        DataPageScope scope = parseEnum(DataPageScope.class,
                getTextOrDefault(content, "scope", "REQUESTOR"));
        RefreshStrategy refreshStrategy = parseEnum(RefreshStrategy.class,
                getTextOrDefault(content, "refreshStrategy", "RELOAD_IF_OLDER_THAN"));
        int refreshInterval = content.has("refreshIntervalSeconds")
                ? content.get("refreshIntervalSeconds").asInt(300)
                : 300;
        DataSourceType dataSource = parseEnum(DataSourceType.class,
                getTextOrDefault(content, "dataSource", "REST_CONNECTOR"));

        Map<String, Object> dataSourceConfig = Map.of();
        if (content.has("dataSourceConfig")) {
            @SuppressWarnings("unchecked")
            Map<String, Object> parsed = objectMapper.convertValue(content.get("dataSourceConfig"), Map.class);
            dataSourceConfig = parsed;
        }

        return new DataPageConfig(name, structure, objectClass, scope, refreshStrategy,
                refreshInterval, dataSource, dataSourceConfig);
    }

    // ── Data loading (stub implementations) ─────────────────────────────

    JsonNode loadFromSource(DataPageConfig config, Map<String, Object> context) {
        return switch (config.dataSource()) {
            case REST_CONNECTOR -> loadFromRestConnector(config, context);
            case ACTIVITY -> loadFromActivity(config, context);
            case REPORT_DEFINITION -> loadFromReportDefinition(config, context);
        };
    }

    private JsonNode loadFromRestConnector(DataPageConfig config, Map<String, Object> context) {
        // Stub: in production, delegate to pega-integration ConnectorService
        ObjectNode result = objectMapper.createObjectNode();
        result.put("_source", "REST_CONNECTOR");
        result.put("_dataPage", config.name());
        result.put("_objectClass", config.objectClass());
        String connectorName = (String) config.dataSourceConfig().getOrDefault("connectorName", "unknown");
        result.put("_connectorName", connectorName);

        if (config.structure() == DataPageStructure.PAGE_LIST) {
            result.set("pxResults", objectMapper.createArrayNode());
        }
        return result;
    }

    private JsonNode loadFromActivity(DataPageConfig config, Map<String, Object> context) {
        // Stub: in production, delegate to pega-workflow ActivityService
        ObjectNode result = objectMapper.createObjectNode();
        result.put("_source", "ACTIVITY");
        result.put("_dataPage", config.name());
        result.put("_objectClass", config.objectClass());
        String activityName = (String) config.dataSourceConfig().getOrDefault("activityName", "unknown");
        result.put("_activityName", activityName);

        if (config.structure() == DataPageStructure.PAGE_LIST) {
            result.set("pxResults", objectMapper.createArrayNode());
        }
        return result;
    }

    private JsonNode loadFromReportDefinition(DataPageConfig config, Map<String, Object> context) {
        // Stub: in production, delegate to pega-reporting ReportService
        ObjectNode result = objectMapper.createObjectNode();
        result.put("_source", "REPORT_DEFINITION");
        result.put("_dataPage", config.name());
        result.put("_objectClass", config.objectClass());
        String reportName = (String) config.dataSourceConfig().getOrDefault("reportName", "unknown");
        result.put("_reportName", reportName);

        if (config.structure() == DataPageStructure.PAGE_LIST) {
            result.set("pxResults", objectMapper.createArrayNode());
        }
        return result;
    }

    // ── Helpers ─────────────────────────────────────────────────────────

    private String buildCacheKey(String name, String className) {
        return name + ":" + className;
    }

    private String extractOperatorId(Map<String, Object> context) {
        if (context == null) return "anonymous";
        Object id = context.get("operatorId");
        return id != null ? id.toString() : "anonymous";
    }

    private String getTextOrDefault(JsonNode node, String field, String defaultValue) {
        if (node != null && node.has(field) && !node.get(field).isNull()) {
            return node.get(field).asText();
        }
        return defaultValue;
    }

    private <E extends Enum<E>> E parseEnum(Class<E> enumClass, String value) {
        try {
            return Enum.valueOf(enumClass, value.toUpperCase().replace(" ", "_"));
        } catch (IllegalArgumentException e) {
            return enumClass.getEnumConstants()[0];
        }
    }

    // ── Cache entry record ──────────────────────────────────────────────

    record CachedEntry(JsonNode data, Instant loadedAt) {}
}
