package com.antigravity.pega.service;

import com.antigravity.pega.domain.Case;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.concurrent.Executors;

@Service
public class CaseService {

    public List<Case> getMyWorklist(String userId) {
        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
            return executor.submit(() -> List.of(
                new Case("C-5001", "Personal Loan Application - John Doe", "New", "High", "Submission", 85, userId, LocalDateTime.now().minusHours(2), List.of("Case Created")),
                new Case("C-5005", "Mortgage Request - Alice Smith", "Pending-Approval", "Medium", "Underwriting", 60, userId, LocalDateTime.now().minusDays(1), List.of("Context verified", "Credit check complete")),
                new Case("C-5012", "Fraud Alert - Transaction 994", "Resolved-Completed", "High", "Fulfillment", 0, userId, LocalDateTime.now().minusDays(2), List.of("Investigation started", "Resolved"))
            )).get();
        } catch (Exception e) {
            throw new RuntimeException("Failed to fetch worklist", e);
        }
    }

    public Case getCaseDetails(String caseId) {
        // Mocking detailed case retrieval
        return new Case(caseId, "Detailed Case View", "Open", "High", "Review", 75, "Worker1", LocalDateTime.now(), List.of("Step 1", "Step 2"));
    }
}
