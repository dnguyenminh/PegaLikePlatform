package vn.com.fecredit.bpm.data.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;
import vn.com.fecredit.bpm.core.engine.event.DataEvent;

/**
 * Event listener that wires DataEvent.DataChanged and DataEvent.DataSaved
 * to DeclarativeRuleService for automatic Trigger/OnChange/Index evaluation.
 */
@Component
public class DeclarativeRuleEventListener {

    private static final Logger log = LoggerFactory.getLogger(DeclarativeRuleEventListener.class);

    private final DeclarativeRuleService declarativeRuleService;
    private final ObjectMapper objectMapper;

    public DeclarativeRuleEventListener(DeclarativeRuleService declarativeRuleService,
                                         ObjectMapper objectMapper) {
        this.declarativeRuleService = declarativeRuleService;
        this.objectMapper = objectMapper;
    }

    @EventListener
    public void onDataChanged(DataEvent.DataChanged event) {
        try {
            JsonNode oldData = objectMapper.valueToTree(event.oldData());
            JsonNode newData = objectMapper.valueToTree(event.newData());
            var activities = declarativeRuleService.evaluateOnChange(
                    event.className(), oldData, newData);
            if (!activities.isEmpty()) {
                log.info("OnChange fired {} activities for {}/{}", activities.size(),
                        event.className(), event.entityId());
            }
        } catch (Exception e) {
            log.error("OnChange evaluation error for {}: {}", event.entityId(), e.getMessage());
        }
    }

    @EventListener
    public void onDataSaved(DataEvent.DataSaved event) {
        try {
            JsonNode entityData = objectMapper.valueToTree(event.entityData());
            TriggerTiming timing = TriggerTiming.valueOf(event.timing());
            declarativeRuleService.executeTriggers(event.className(), timing, entityData);
        } catch (Exception e) {
            log.error("Trigger execution error for {}: {}", event.entityId(), e.getMessage());
        }
    }
}
