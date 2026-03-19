package com.antigravity.pega.service;

import com.antigravity.pega.domain.Rule;
import com.antigravity.pega.domain.RuleType;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.concurrent.Executors;

@Service
public class RuleService {

    public List<Rule> getAllRules() {
        // Using Virtual Threads for high-performance retrieval
        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
            return executor.submit(() -> List.of(
                new Rule("R-001", "Personal Loan Case", RuleType.CASE_TYPE, "Available", "SystemAdmin", LocalDateTime.now()),
                new Rule("R-002", "Approve Loan Flow", RuleType.FLOW, "Available", "DevUser1", LocalDateTime.now().minusHours(2)),
                new Rule("R-003", "Initialize Loan Data", RuleType.DATA_TRANSFORM, "Draft", "DevUser1", LocalDateTime.now().minusDays(1)),
                new Rule("R-004", "Customer Details Section", RuleType.UI_SECTION, "Available", "DevUser2", LocalDateTime.now().minusHours(5)),
                new Rule("R-005", "Credit Bureau Integration", RuleType.DATA_PAGE, "Exception", "SystemAdmin", LocalDateTime.now().minusMinutes(30)),
                new Rule("R-006", "Auto Approval Logic", RuleType.DECISION_TABLE, "Available", "DevUser1", LocalDateTime.now().minusDays(2))
            )).get();
        } catch (Exception e) {
            throw new RuntimeException("Failed to retrieve rules", e);
        }
    }
}
