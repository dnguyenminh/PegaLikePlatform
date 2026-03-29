package vn.com.fecredit.bpm.data.service;

import com.fasterxml.jackson.databind.JsonNode;

import java.util.Map;

/**
 * Data Page service — Data Virtualization layer (Rule-Declare-Pages).
 * <p>
 * Provides cached data access with scope-aware caching:
 * <ul>
 *   <li>THREAD — per virtual thread (ThreadLocal)</li>
 *   <li>REQUESTOR — per user session (keyed by operatorId)</li>
 *   <li>NODE — shared across all users on this node (Caffeine cache)</li>
 * </ul>
 * <p>
 * Refresh strategies:
 * <ul>
 *   <li>RELOAD_IF_OLDER_THAN — TTL-based refresh</li>
 *   <li>RELOAD_ONCE — load once, never refresh</li>
 *   <li>MANUAL — explicit refresh only</li>
 * </ul>
 *
 * @see DataPageConfig
 * @see DataPageScope
 * @see RefreshStrategy
 */
public interface DataPageService {

    /**
     * Get data page content (cached based on scope and refresh strategy).
     *
     * @param name      data page name (e.g. "D_CustomerList")
     * @param className class context for rule resolution
     * @param context   execution context (must contain "operatorId" for REQUESTOR scope)
     * @return cached or freshly loaded data as JsonNode
     */
    JsonNode getDataPage(String name, String className, Map<String, Object> context);

    /**
     * Force refresh a data page — reload from source regardless of cache state.
     *
     * @param name      data page name
     * @param className class context for rule resolution
     */
    void refreshDataPage(String name, String className);

    /**
     * Invalidate (remove) a data page from all cache scopes.
     *
     * @param name      data page name
     * @param className class context for rule resolution
     */
    void invalidateDataPage(String name, String className);
}
