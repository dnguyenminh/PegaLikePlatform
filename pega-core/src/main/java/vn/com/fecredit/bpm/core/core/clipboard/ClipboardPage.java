package vn.com.fecredit.bpm.core.core.clipboard;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Represents a single page on the Clipboard — analogous to a Pega ClipboardPage.
 * Supports scalar properties, embedded pages, page lists, and page groups.
 */
public class ClipboardPage {

    private final String pageName;
    private final Map<String, Object> properties;
    private final Map<String, ClipboardPage> embeddedPages = new HashMap<>();
    private final Map<String, List<ClipboardPage>> pageLists = new HashMap<>();
    private final Map<String, Map<String, ClipboardPage>> pageGroups = new HashMap<>();

    public ClipboardPage(String pageName, Map<String, Object> properties) {
        this.pageName = pageName;
        this.properties = new HashMap<>(properties);
    }

    public String getPageName() { return pageName; }

    public Object getProperty(String name) { return properties.get(name); }

    public void setProperty(String name, Object value) { properties.put(name, value); }

    public Map<String, Object> getProperties() { return Map.copyOf(properties); }

    public ClipboardPage getEmbeddedPage(String name) { return embeddedPages.get(name); }

    public ClipboardPage getOrCreateEmbeddedPage(String name) {
        return embeddedPages.computeIfAbsent(name, k -> new ClipboardPage(k, new HashMap<>()));
    }

    public void setEmbeddedPage(String name, ClipboardPage page) { embeddedPages.put(name, page); }

    public List<ClipboardPage> getPageList(String name) {
        return pageLists.getOrDefault(name, List.of());
    }

    public void setPageList(String name, List<ClipboardPage> list) { pageLists.put(name, list); }

    public Map<String, ClipboardPage> getPageGroup(String name) {
        return pageGroups.getOrDefault(name, Map.of());
    }

    public void setPageGroup(String name, Map<String, ClipboardPage> group) { pageGroups.put(name, group); }
}
