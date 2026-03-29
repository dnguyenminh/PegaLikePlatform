package vn.com.fecredit.bpm.sla.domain;

/**
 * SLA Instance status enum — aligned with design spec §7.
 * <ul>
 *   <li>ACTIVE — timer is running</li>
 *   <li>PAUSED — timer paused (Case in Pending state)</li>
 *   <li>COMPLETED — assignment completed before deadline</li>
 *   <li>BREACHED — deadline exceeded</li>
 * </ul>
 */
public enum SLAStatus {
    ACTIVE,
    PAUSED,
    COMPLETED,
    BREACHED
}
