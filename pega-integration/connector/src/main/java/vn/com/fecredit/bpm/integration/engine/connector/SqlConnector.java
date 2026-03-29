package vn.com.fecredit.bpm.integration.engine.connector;

import vn.com.fecredit.bpm.integration.domain.integration.ConnectorDefinition;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.DriverManagerDataSource;
import org.springframework.stereotype.Component;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * SQL Connector using Spring JdbcTemplate with per-connector DataSource.
 */
@Component
public class SqlConnector {

    private static final Logger log = LoggerFactory.getLogger(SqlConnector.class);

    private final ConcurrentHashMap<String, JdbcTemplate> jdbcTemplates = new ConcurrentHashMap<>();

    public Map<String, Object> execute(ConnectorDefinition connector, Map<String, Object> inputData) {
        try {
            JdbcTemplate jdbc = jdbcTemplates.computeIfAbsent(connector.getName(), k ->
                    buildJdbcTemplate(connector));

            String sql = connector.getSqlQuery();
            if (sql == null || sql.isBlank()) {
                return Map.of("success", false, "error", "No SQL query defined");
            }

            // Interpolate parameters
            if (inputData != null) {
                for (var entry : inputData.entrySet()) {
                    sql = sql.replace(":" + entry.getKey(), String.valueOf(entry.getValue()));
                }
            }

            String upperSql = sql.trim().toUpperCase();
            Map<String, Object> result = new LinkedHashMap<>();

            if (upperSql.startsWith("SELECT")) {
                List<Map<String, Object>> rows = jdbc.queryForList(sql);
                result.put("success", true);
                result.put("rows", rows);
                result.put("rowCount", rows.size());
            } else {
                int affected = jdbc.update(sql);
                result.put("success", true);
                result.put("rowsAffected", affected);
            }

            result.put("connector", connector.getName());
            return result;

        } catch (Exception e) {
            log.error("SQL connector error [{}]: {}", connector.getName(), e.getMessage());
            return Map.of("success", false, "error", e.getMessage());
        }
    }

    private JdbcTemplate buildJdbcTemplate(ConnectorDefinition connector) {
        var ds = new DriverManagerDataSource();
        ds.setUrl(connector.getBaseUrl());
        if (connector.getDataSourceName() != null) {
            // Use JNDI or connection string from dataSourceName
            ds.setUrl(connector.getDataSourceName());
        }
        return new JdbcTemplate(ds);
    }
}
