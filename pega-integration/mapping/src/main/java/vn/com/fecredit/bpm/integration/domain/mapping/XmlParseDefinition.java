package vn.com.fecredit.bpm.integration.domain.mapping;

import java.util.List;

/**
 * Rule-Parse-XML definition — parses XML document using XPath into Clipboard properties.
 * Stored as JSONB content in the rules table with rule_type = "Rule-Parse-XML".
 *
 * @param rootElementName  root XML element name
 * @param namespace        XML namespace (optional)
 * @param mappings         XPath → property mappings
 * @param namespaceBindings namespace prefix bindings
 * @param stripNamespaces  remove namespaces before parsing
 */
public record XmlParseDefinition(
    String rootElementName,
    String namespace,
    List<XmlFieldMapping> mappings,
    List<NamespaceBinding> namespaceBindings,
    boolean stripNamespaces
) {
    /**
     * Single XPath → property mapping.
     *
     * @param xpath        XPath expression
     * @param mapTo        clipboard property target
     * @param dataType     expected data type
     * @param defaultValue fallback if XPath not found
     */
    public record XmlFieldMapping(
        String xpath,
        String mapTo,
        String dataType,
        String defaultValue
    ) {}

    /**
     * XML namespace prefix binding.
     *
     * @param prefix namespace prefix
     * @param uri    namespace URI
     */
    public record NamespaceBinding(String prefix, String uri) {}
}
