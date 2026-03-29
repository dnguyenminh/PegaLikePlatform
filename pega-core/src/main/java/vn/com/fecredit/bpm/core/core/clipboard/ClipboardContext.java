package vn.com.fecredit.bpm.core.core.clipboard;

import vn.com.fecredit.bpm.core.exception.ClipboardTypeConversionException;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.*;

/**
 * Enhanced Clipboard context with ScopedValue propagation,
 * type-safe getters, PageList/PageGroup operations, and merge strategies.
 */
public class ClipboardContext {

    public static final ScopedValue<ClipboardContext> CURRENT = ScopedValue.newInstance();

    private final Clipboard clipboard;

    public ClipboardContext() {
        this.clipboard = new Clipboard();
    }

    public ClipboardContext(Clipboard clipboard) {
        this.clipboard = clipboard;
    }

    public Clipboard clipboard() { return clipboard; }

    // ── Type-safe getters ──────────────────────────────────────────

    public String getString(String path) {
        Object val = clipboard.resolve(path);
        if (val == null) return null;
        if (val instanceof String s) return s;
        return val.toString();
    }

    public Integer getInteger(String path) {
        Object val = clipboard.resolve(path);
        if (val == null) return null;
        if (val instanceof Integer i) return i;
        if (val instanceof Number n) return n.intValue();
        if (val instanceof String s) {
            try { return Integer.parseInt(s); }
            catch (NumberFormatException e) { throw new ClipboardTypeConversionException(path, "Integer", val); }
        }
        throw new ClipboardTypeConversionException(path, "Integer", val);
    }

    public BigDecimal getDecimal(String path) {
        Object val = clipboard.resolve(path);
        if (val == null) return null;
        if (val instanceof BigDecimal bd) return bd;
        if (val instanceof Number n) return BigDecimal.valueOf(n.doubleValue());
        if (val instanceof String s) {
            try { return new BigDecimal(s); }
            catch (NumberFormatException e) { throw new ClipboardTypeConversionException(path, "BigDecimal", val); }
        }
        throw new ClipboardTypeConversionException(path, "BigDecimal", val);
    }

    public Boolean getBoolean(String path) {
        Object val = clipboard.resolve(path);
        if (val == null) return null;
        if (val instanceof Boolean b) return b;
        if (val instanceof String s) return Boolean.parseBoolean(s);
        throw new ClipboardTypeConversionException(path, "Boolean", val);
    }

    public LocalDateTime getDateTime(String path) {
        Object val = clipboard.resolve(path);
        if (val == null) return null;
        if (val instanceof LocalDateTime ldt) return ldt;
        if (val instanceof String s) return LocalDateTime.parse(s);
        throw new ClipboardTypeConversionException(path, "LocalDateTime", val);
    }

    // ── Value operations ───────────────────────────────────────────

    public Object getValue(String path) { return clipboard.resolve(path); }
    public void setValue(String path, Object value) { clipboard.set(path, value); }

    public void removeValue(String path) {
        // Remove by setting null
        clipboard.set(path, null);
    }

    public boolean hasValue(String path) {
        return clipboard.resolve(path) != null;
    }

    // ── Merge strategies ───────────────────────────────────────────

    public enum MergeStrategy { OVERWRITE, APPEND, DEEP_MERGE }

    @SuppressWarnings("unchecked")
    public void mergePage(String targetPage, ClipboardPage source, MergeStrategy strategy) {
        var target = clipboard.getPage(targetPage);
        switch (strategy) {
            case OVERWRITE -> clipboard.putPage(targetPage, source);
            case APPEND -> source.getProperties().forEach(target::setProperty);
            case DEEP_MERGE -> source.getProperties().forEach((k, v) -> {
                if (v instanceof Map && target.getProperty(k) instanceof Map existing) {
                    ((Map<String, Object>) existing).putAll((Map<String, Object>) v);
                } else {
                    target.setProperty(k, v);
                }
            });
        }
    }

    public void adoptPage(String sourcePath, String targetPath) {
        var page = clipboard.getPage(sourcePath);
        clipboard.putPage(targetPath, page);
    }
}
