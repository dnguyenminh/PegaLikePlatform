package vn.com.fecredit.bpm.data.domain.data;

/**
 * Sealed interface cho DataPage source configuration.
 */
public sealed interface DataSourceConfig
        permits DataSourceConfig.ConnectorSource,
                DataSourceConfig.ActivitySource,
                DataSourceConfig.ReportSource,
                DataSourceConfig.LookupSource {

    record ConnectorSource(String connectorName, String method, java.util.Map<String, Object> params)
            implements DataSourceConfig {}

    record ActivitySource(String activityName, java.util.Map<String, Object> params)
            implements DataSourceConfig {}

    record ReportSource(String reportName, java.util.Map<String, Object> filters)
            implements DataSourceConfig {}

    record LookupSource(String tableName, String keyColumn, Object keyValue)
            implements DataSourceConfig {}
}
