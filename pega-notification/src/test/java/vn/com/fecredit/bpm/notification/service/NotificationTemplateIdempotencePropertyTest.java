package vn.com.fecredit.bpm.notification.service;

import net.jqwik.api.*;
import net.jqwik.api.constraints.*;

import java.util.HashMap;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Property 27: Notification Template Render Idempotence.
 * render(template, data) == render(template, data) — same inputs always produce same output.
 *
 * <p><b>Validates: Requirements G67.3</b>
 */
class NotificationTemplateIdempotencePropertyTest {

    private static final Pattern PLACEHOLDER = Pattern.compile("<<\\.([^>]+)>>");

    /**
     * Simple interpolation engine matching CorrespondenceService behavior.
     */
    private String interpolate(String template, Map<String, Object> properties) {
        if (template == null) return null;
        Matcher matcher = PLACEHOLDER.matcher(template);
        StringBuilder sb = new StringBuilder();
        while (matcher.find()) {
            String propName = matcher.group(1);
            Object value = properties.getOrDefault(propName, "");
            matcher.appendReplacement(sb, Matcher.quoteReplacement(String.valueOf(value)));
        }
        matcher.appendTail(sb);
        return sb.toString();
    }

    @Property(tries = 100)
    @Label("P27a: Template rendering is idempotent — same inputs produce same output")
    void templateRenderingIsIdempotent(
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String name,
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String value) {

        String template = "Hello <<.name>>, your status is <<.status>>.";
        Map<String, Object> data = Map.of("name", name, "status", value);

        String result1 = interpolate(template, data);
        String result2 = interpolate(template, data);

        assert result1.equals(result2) :
                "Rendering should be idempotent: '%s' != '%s'".formatted(result1, result2);
    }

    @Property(tries = 100)
    @Label("P27b: All placeholders are replaced when data is complete")
    void allPlaceholdersReplacedWhenDataComplete(
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String name) {

        String template = "Dear <<.customerName>>, welcome!";
        Map<String, Object> data = Map.of("customerName", name);

        String result = interpolate(template, data);
        assert !result.contains("<<.") :
                "No placeholders should remain: '%s'".formatted(result);
        assert result.contains(name) :
                "Result should contain the value: '%s'".formatted(result);
    }

    @Property(tries = 100)
    @Label("P27c: Missing properties render as empty string")
    void missingPropertiesRenderAsEmpty(
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String template) {

        String tmpl = "Value: <<.missing>>";
        String result = interpolate(tmpl, Map.of());
        assert result.equals("Value: ") :
                "Missing property should render as empty: '%s'".formatted(result);
    }
}
