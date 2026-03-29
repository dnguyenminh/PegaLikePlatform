package vn.com.fecredit.bpm.data.service;

/**
 * Data source type for Data Pages — where the data is loaded from.
 *
 * <ul>
 *   <li>{@link #REST_CONNECTOR} — load via REST connector rule</li>
 *   <li>{@link #ACTIVITY} — load via Activity rule execution</li>
 *   <li>{@link #REPORT_DEFINITION} — load via Report Definition query</li>
 * </ul>
 */
public enum DataSourceType {
    REST_CONNECTOR,
    ACTIVITY,
    REPORT_DEFINITION
}
