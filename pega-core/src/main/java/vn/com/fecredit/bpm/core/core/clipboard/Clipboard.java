package vn.com.fecredit.bpm.core.core.clipboard;

import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Thread-local working memory for a single request/flow execution.
 * Analogous to the Pega Clipboard — holds all pages accessible during processing.
 *
 * Access the current Clipboard via the ScopedValue:
 * <pre>
 *   ScopedValue.where(Clipboard.CURRENT, new Clipboard()).run(() -> { .. });
 *   Clipboard cb = Clipboard.CURRENT.get();
 * </pre>
 */
public class Clipboard {

    /** ScopedValue carrier — propagates safely across Virtual Threads. */
    public static final ScopedValue<Clipboard> CURRENT = ScopedValue.newInstance();

    private final Map<String, ClipboardPage> pages = new ConcurrentHashMap<>();

    // ─── Page access ─────────────────────────────────────────────────────────

    public ClipboardPage getPage(String pageName) {
        return pages.computeIfAbsent(pageName, k -> new ClipboardPage(k, new HashMap<>()));
    }

    public void putPage(String pageName, ClipboardPage page) {
        pages.put(pageName, page);
    }

    public void removePage(String pageName) {
        pages.remove(pageName);
    }

    public boolean hasPage(String pageName) {
        return pages.containsKey(pageName);
    }

    public Map<String, ClipboardPage> getAllPages() {
        return Map.copyOf(pages);
    }

    // ─── Property path resolution ─────────────────────────────────────────────

    /**
     * Resolve a dot-separated property path, e.g. ".Customer.Address.City"
     * or "Customer.Address.City".
     *
     * @return The value at the path, or {@code null} if any segment is missing.
     */
    public Object resolve(String propertyPath) {
        if (propertyPath == null || propertyPath.isBlank()) return null;

        String path = propertyPath.startsWith(".") ? propertyPath.substring(1) : propertyPath;
        String[] segments = path.split("\\.");

        if (segments.length == 0) return null;

        ClipboardPage current = pages.get(segments[0]);
        if (current == null) return null;

        // Single segment → return the page itself
        if (segments.length == 1) return current;

        // Navigate embedded pages down to the second-to-last segment
        for (int i = 1; i < segments.length - 1; i++) {
            current = current.getEmbeddedPage(segments[i]);
            if (current == null) return null;
        }

        return current.getProperty(segments[segments.length - 1]);
    }

    /**
     * Set a value at a dot-separated property path.
     * Intermediate pages are created automatically.
     */
    public void set(String propertyPath, Object value) {
        if (propertyPath == null || propertyPath.isBlank()) return;

        String path = propertyPath.startsWith(".") ? propertyPath.substring(1) : propertyPath;
        String[] segments = path.split("\\.");

        if (segments.length == 0) return;

        ClipboardPage current = pages.computeIfAbsent(
                segments[0], k -> new ClipboardPage(k, new HashMap<>()));

        for (int i = 1; i < segments.length - 1; i++) {
            current = current.getOrCreateEmbeddedPage(segments[i]);
        }

        if (segments.length > 1) {
            current.setProperty(segments[segments.length - 1], value);
        }
    }
}
