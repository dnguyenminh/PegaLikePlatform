package vn.com.fecredit.bpm.workflow.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;
import vn.com.fecredit.bpm.workflow.domain.FlowConnector;
import vn.com.fecredit.bpm.workflow.domain.FlowDefinition;
import vn.com.fecredit.bpm.workflow.domain.FlowShape;

import java.util.List;

/**
 * Resolves {@link FlowDefinition} by looking up the flow definition
 * from the existing {@link FlowDefinitionService} and parsing its JSON content
 * into the domain model records.
 *
 * <p>Falls back to an empty definition if the flow is not found,
 * allowing the caller to handle the error.
 */
@Component
public class RuleBasedFlowDefinitionResolver implements FlowDefinitionResolver {

    private static final Logger log = LoggerFactory.getLogger(RuleBasedFlowDefinitionResolver.class);
    private static final ObjectMapper MAPPER = new ObjectMapper();

    private final FlowDefinitionService flowDefinitionService;

    public RuleBasedFlowDefinitionResolver(FlowDefinitionService flowDefinitionService) {
        this.flowDefinitionService = flowDefinitionService;
    }

    @Override
    public FlowDefinition resolve(String flowRuleName) {
        try {
            var legacyDef = flowDefinitionService.getFlowByName(flowRuleName);

            List<FlowShape> shapes = MAPPER.readValue(
                    legacyDef.getShapesJson(),
                    new TypeReference<>() {});

            List<FlowConnector> connectors = MAPPER.readValue(
                    legacyDef.getConnectorsJson(),
                    new TypeReference<>() {});

            return new FlowDefinition(shapes, connectors);
        } catch (Exception e) {
            throw new IllegalArgumentException(
                    "Cannot resolve flow definition '%s': %s".formatted(flowRuleName, e.getMessage()), e);
        }
    }
}
