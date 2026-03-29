package vn.com.fecredit.bpm.data.service;

/**
 * Cache scope for Data Pages — determines where cached data is stored.
 *
 * <ul>
 *   <li>{@link #THREAD} — per virtual thread (ThreadLocal)</li>
 *   <li>{@link #REQUESTOR} — per user session (ConcurrentHashMap keyed by operatorId)</li>
 *   <li>{@link #NODE} — shared across all users on this node (Caffeine cache)</li>
 * </ul>
 */
public enum DataPageScope {
    THREAD,
    REQUESTOR,
    NODE
}
