package vn.com.fecredit.bpm.core.core.clipboard;

import java.util.ArrayList;
import java.util.List;

/**
 * Parses dot-notation clipboard paths into typed segments.
 * Supports property, index (numeric), and key (parenthesized) segments.
 *
 * Examples:
 *   ".Customer.Addresses(1).City" → [Property("Customer"), Property("Addresses"), Index(1), Property("City")]
 *   ".Orders(OrderId=123).Total" → [Property("Orders"), Key("OrderId", "123"), Property("Total")]
 */
public final class ClipboardPathParser {

    private ClipboardPathParser() {}

    public sealed interface PathSegment permits PropertySegment, IndexSegment, KeySegment {}

    public record PropertySegment(String name) implements PathSegment {}
    public record IndexSegment(int index) implements PathSegment {}
    public record KeySegment(String keyName, String keyValue) implements PathSegment {}

    public static List<PathSegment> parse(String path) {
        if (path == null || path.isBlank()) return List.of();

        String normalized = path.startsWith(".") ? path.substring(1) : path;
        var segments = new ArrayList<PathSegment>();

        for (String part : normalized.split("\\.")) {
            if (part.isEmpty()) continue;

            int parenStart = part.indexOf('(');
            if (parenStart >= 0) {
                String propName = part.substring(0, parenStart);
                if (!propName.isEmpty()) segments.add(new PropertySegment(propName));

                String inner = part.substring(parenStart + 1, part.length() - 1);
                if (inner.contains("=")) {
                    String[] kv = inner.split("=", 2);
                    segments.add(new KeySegment(kv[0], kv[1]));
                } else {
                    try {
                        segments.add(new IndexSegment(Integer.parseInt(inner)));
                    } catch (NumberFormatException e) {
                        segments.add(new PropertySegment(inner));
                    }
                }
            } else {
                segments.add(new PropertySegment(part));
            }
        }
        return List.copyOf(segments);
    }
}
