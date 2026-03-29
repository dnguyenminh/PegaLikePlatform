package vn.com.fecredit.bpm.security.filter;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.core.MethodParameter;
import org.springframework.http.MediaType;
import org.springframework.http.converter.HttpMessageConverter;
import org.springframework.http.server.ServerHttpRequest;
import org.springframework.http.server.ServerHttpResponse;
import org.springframework.http.server.ServletServerHttpRequest;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.servlet.mvc.method.annotation.ResponseBodyAdvice;
import vn.com.fecredit.bpm.security.domain.MaskingStrategy;
import vn.com.fecredit.bpm.security.domain.PropertyAccessResult;

import java.util.Map;

/**
 * Step 7: Property-Level Security — response serializer masking.
 *
 * <p>Reads the property masking map set by {@link SecurityPipelineFilter}
 * and applies masking strategies (HIDE, ALL_ASTERISKS, PARTIAL_MASK) to
 * sensitive properties in JSON responses.
 */
@ControllerAdvice
public class PropertyMaskingAdvice implements ResponseBodyAdvice<Object> {

    private final ObjectMapper objectMapper;

    public PropertyMaskingAdvice(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    @Override
    public boolean supports(MethodParameter returnType, Class<? extends HttpMessageConverter<?>> converterType) {
        return true;
    }

    @Override
    @SuppressWarnings("unchecked")
    public Object beforeBodyWrite(Object body, MethodParameter returnType,
                                   MediaType selectedContentType,
                                   Class<? extends HttpMessageConverter<?>> selectedConverterType,
                                   ServerHttpRequest request, ServerHttpResponse response) {
        if (!(request instanceof ServletServerHttpRequest servletRequest)) return body;

        HttpServletRequest httpRequest = servletRequest.getServletRequest();
        Map<String, PropertyAccessResult> masking =
                (Map<String, PropertyAccessResult>) httpRequest.getAttribute(SecurityPipelineFilter.PROPERTY_MASKING_ATTR);

        if (masking == null || masking.isEmpty() || body == null) return body;

        try {
            JsonNode node = objectMapper.valueToTree(body);
            if (node.isObject()) {
                applyMasking((ObjectNode) node, masking);
                return objectMapper.treeToValue(node, body.getClass());
            }
        } catch (Exception e) {
            // If masking fails, return original body — don't break the response
        }
        return body;
    }

    private void applyMasking(ObjectNode node, Map<String, PropertyAccessResult> masking) {
        for (var entry : masking.entrySet()) {
            String prop = entry.getKey();
            PropertyAccessResult result = entry.getValue();
            if (!node.has(prop)) continue;

            switch (result.masking()) {
                case HIDE -> node.remove(prop);
                case ALL_ASTERISKS -> {
                    String val = node.get(prop).asText("");
                    node.put(prop, "*".repeat(Math.max(val.length(), 3)));
                }
                case PARTIAL_MASK -> {
                    String val = node.get(prop).asText("");
                    if (val.length() > 4) {
                        node.put(prop, "*".repeat(val.length() - 4) + val.substring(val.length() - 4));
                    } else {
                        node.put(prop, "****");
                    }
                }
                case NONE -> { /* no masking */ }
            }

            // Also check nested caseData / data objects
            if (node.has("caseData") && node.get("caseData").isObject()) {
                applyMasking((ObjectNode) node.get("caseData"), masking);
            }
        }
    }
}
