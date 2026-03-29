package vn.com.fecredit.bpm.data.service;

import java.util.Map;

/**
 * Immutable configuration record for a Data Page (Rule-Declare-Pages).
 * Resolved from the rules table JSONB content.
 *
 * @param name                   Data page name (e.g. "D_CustomerList")
 * @param structure              PAGE (single object) or PAGE_LIST (list)
 * @param objectClass            Class name of the data object (e.g. "Data-Customer")
 * @param scope                  Cache scope: THREAD, REQUESTOR, NODE
 * @param refreshStrategy        When to reload: RELOAD_IF_OLDER_THAN, RELOAD_ONCE, MANUAL
 * @param refreshIntervalSeconds TTL in seconds (only used with RELOAD_IF_OLDER_THAN)
 * @param dataSource             Source type: REST_CONNECTOR, ACTIVITY, REPORT_DEFINITION
 * @param dataSourceConfig       Source-specific configuration (connector name, params, etc.)
 */
public record DataPageConfig(
        String name,
        DataPageStructure structure,
        String objectClass,
        DataPageScope scope,
        RefreshStrategy refreshStrategy,
        int refreshIntervalSeconds,
        DataSourceType dataSource,
        Map<String, Object> dataSourceConfig
) {

    /**
     * Compact constructor with validation.
     */
    public DataPageConfig {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("Data page name must not be blank");
        }
        if (structure == null) {
            structure = DataPageStructure.PAGE;
        }
        if (objectClass == null || objectClass.isBlank()) {
            throw new IllegalArgumentException("Object class must not be blank");
        }
        if (scope == null) {
            scope = DataPageScope.REQUESTOR;
        }
        if (refreshStrategy == null) {
            refreshStrategy = RefreshStrategy.RELOAD_IF_OLDER_THAN;
        }
        if (refreshIntervalSeconds < 0) {
            throw new IllegalArgumentException("Refresh interval must be >= 0");
        }
        if (dataSource == null) {
            dataSource = DataSourceType.REST_CONNECTOR;
        }
        if (dataSourceConfig == null) {
            dataSourceConfig = Map.of();
        }
    }
}
