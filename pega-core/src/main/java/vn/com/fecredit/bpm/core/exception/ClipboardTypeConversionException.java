package vn.com.fecredit.bpm.core.exception;

/** Type conversion failure on Clipboard. */
public class ClipboardTypeConversionException extends RuntimeException {
    public ClipboardTypeConversionException(String path, String expectedType, Object actualValue) {
        super("Cannot convert value at '%s' to %s: %s".formatted(path, expectedType,
                actualValue != null ? actualValue.getClass().getSimpleName() : "null"));
    }
}
