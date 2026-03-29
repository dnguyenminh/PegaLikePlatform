package vn.com.fecredit.bpm.security.domain;

/**
 * Result of an ABAC property-level access check.
 *
 * @param allowed  whether access to the property is allowed
 * @param masking  masking strategy to apply when displaying the property value
 */
public record PropertyAccessResult(
    boolean allowed,
    MaskingStrategy masking
) {
    /** Convenience factory for a fully allowed result with no masking. */
    public static PropertyAccessResult grant() {
        return new PropertyAccessResult(true, MaskingStrategy.NONE);
    }

    /** Convenience factory for a denied result (hidden). */
    public static PropertyAccessResult denied() {
        return new PropertyAccessResult(false, MaskingStrategy.HIDE);
    }

    /** Convenience factory for allowed with a specific masking strategy. */
    public static PropertyAccessResult grantWithMasking(MaskingStrategy masking) {
        return new PropertyAccessResult(true, masking);
    }
}
