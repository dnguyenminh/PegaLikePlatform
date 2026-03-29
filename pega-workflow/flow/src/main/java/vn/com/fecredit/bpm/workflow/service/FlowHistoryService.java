package vn.com.fecredit.bpm.workflow.service;

import vn.com.fecredit.bpm.workflow.domain.workflow.FlowHistory;
import vn.com.fecredit.bpm.workflow.repository.FlowHistoryRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;

@Service
public class FlowHistoryService {
    private static final Logger log = LoggerFactory.getLogger(FlowHistoryService.class);
    private final FlowHistoryRepository repository;
    private final ObjectMapper objectMapper;

    public FlowHistoryService(FlowHistoryRepository repository) {
        this.repository = repository;
        this.objectMapper = new ObjectMapper();
    }

    @Transactional
    public void recordHistory(Long flowInstanceId, String shapeId, String shapeType,
                               String action, String outcome, String performedBy,
                               Map<String, Object> details) {
        try {
            FlowHistory history = FlowHistory.builder()
                    .flowInstanceId(flowInstanceId)
                    .shapeId(shapeId)
                    .shapeType(shapeType)
                    .action(action)
                    .outcome(outcome)
                    .performedBy(performedBy)
                    .detailsJson(objectMapper.writeValueAsString(details))
                    .build();
            repository.save(history);
        } catch (Exception e) {
            log.warn("Could not record flow history for instance {}: {}", flowInstanceId, e.getMessage());
        }
    }

    public List<FlowHistory> getHistory(Long flowInstanceId) {
        return repository.findByFlowInstanceIdOrderByExecutedAtAsc(flowInstanceId);
    }
}
