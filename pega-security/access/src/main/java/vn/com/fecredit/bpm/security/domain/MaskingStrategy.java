package vn.com.fecredit.bpm.security.domain;

/**
 * Masking strategy for property-level access control (ABAC).
 * Determines how sensitive property values are displayed.
 *
 * <ul>
 *   <li>NONE — no masking, full value visible</li>
 *   <li>ALL_ASTERISKS — entire value replaced with asterisks</li>
 *   <li>PARTIAL_MASK — partial masking (e.g., last 4 digits visible)</li>
 *   <li>HIDE — property completely hidden from response</li>
 * </ul>
 */
public enum MaskingStrategy {
    NONE,
    ALL_ASTERISKS,
    PARTIAL_MASK,
    HIDE
}
