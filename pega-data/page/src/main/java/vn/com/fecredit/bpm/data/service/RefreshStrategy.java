package vn.com.fecredit.bpm.data.service;

/**
 * Refresh strategy for Data Pages — controls when cached data is reloaded.
 *
 * <ul>
 *   <li>{@link #RELOAD_IF_OLDER_THAN} — TTL-based: reload if cache entry is older than refreshIntervalSeconds</li>
 *   <li>{@link #RELOAD_ONCE} — load once, never refresh (cache forever within scope)</li>
 *   <li>{@link #MANUAL} — explicit refresh only via {@code refreshDataPage()}</li>
 * </ul>
 */
public enum RefreshStrategy {
    RELOAD_IF_OLDER_THAN,
    RELOAD_ONCE,
    MANUAL
}
