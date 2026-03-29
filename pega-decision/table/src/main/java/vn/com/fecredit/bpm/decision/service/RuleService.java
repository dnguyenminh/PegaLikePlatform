package vn.com.fecredit.bpm.decision.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.Executors;

@Service
public class RuleService {

    private static final ObjectMapper mapper = new ObjectMapper();

    public List<Rule> getAllRules() {
        // Using Virtual Threads for high-performance retrieval
        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
            return executor.submit(() -> {
                var now = Instant.now();
                return List.of(
                    Rule.builder().id(UUID.randomUUID()).name("Personal Loan Case").ruleType("Rule-Obj-CaseType").appliesTo("Work").rulesetName("App").rulesetVersion("01-01-01").tenantId(UUID.randomUUID()).status(RuleStatus.AVAILABLE).content(toNode("status", "Available")).createdAt(now).updatedAt(now).build(),
                    Rule.builder().id(UUID.randomUUID()).name("Approve Loan Flow").ruleType("Rule-Obj-Flow").appliesTo("Work").rulesetName("App").rulesetVersion("01-01-01").tenantId(UUID.randomUUID()).status(RuleStatus.AVAILABLE).content(toNode("status", "Available")).createdAt(now).updatedAt(now).build(),
                    Rule.builder().id(UUID.randomUUID()).name("Initialize Loan Data").ruleType("Rule-Declare-DataTransform").appliesTo("Work").rulesetName("App").rulesetVersion("01-01-01").tenantId(UUID.randomUUID()).status(RuleStatus.DRAFT).content(toNode("status", "Draft")).createdAt(now).updatedAt(now).build(),
                    Rule.builder().id(UUID.randomUUID()).name("Customer Details Section").ruleType("Rule-HTML-Section").appliesTo("Work").rulesetName("App").rulesetVersion("01-01-01").tenantId(UUID.randomUUID()).status(RuleStatus.AVAILABLE).content(toNode("status", "Available")).createdAt(now).updatedAt(now).build(),
                    Rule.builder().id(UUID.randomUUID()).name("Credit Bureau Integration").ruleType("Rule-Declare-Pages").appliesTo("Data").rulesetName("App").rulesetVersion("01-01-01").tenantId(UUID.randomUUID()).status(RuleStatus.BLOCKED).content(toNode("status", "Exception")).createdAt(now).updatedAt(now).build(),
                    Rule.builder().id(UUID.randomUUID()).name("Auto Approval Logic").ruleType("Rule-Declare-DecisionTable").appliesTo("Work").rulesetName("App").rulesetVersion("01-01-01").tenantId(UUID.randomUUID()).status(RuleStatus.AVAILABLE).content(toNode("status", "Available")).createdAt(now).updatedAt(now).build()
                );
            }).get();
        } catch (Exception e) {
            throw new RuntimeException("Failed to retrieve rules", e);
        }
    }

    private static ObjectNode toNode(String key, String value) {
        ObjectNode node = mapper.createObjectNode();
        node.put(key, value);
        return node;
    }
}
