package vn.com.fecredit.bpm.reporting.service;

import vn.com.fecredit.bpm.sla.dto.*;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.concurrent.Executors;

@Service
public class DashboardService {

    /**
     * Fetches dashboard metrics. In a real scenario, this would aggregate data from DB.
     * Using Virtual Threads for high-throughput potential (simulating async aggregation).
     */
    public CaseSLAMetrics getSlaMetrics() {
        // Simulating high-performance data aggregation using Virtual Threads
        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
            return executor.submit(() -> {
                // Mock data matching the Stitch design
                var attentionCases = List.of(
                    new CaseAttentionItem("C-1001", "Loan Approval Process", "High", "02:15:00", 85),
                    new CaseAttentionItem("C-1005", "Customer Onboarding", "Medium", "08:45:00", 60),
                    new CaseAttentionItem("C-1012", "Fraud Investigation", "High", "00:12:00", 98),
                    new CaseAttentionItem("C-1020", "Mortgage Review", "Low", "14:30:00", 40)
                );

                var performanceItems = List.of(
                    new SLAPerformanceItem("Personal Loan", 120, 15),
                    new SLAPerformanceItem("Onboarding", 85, 5),
                    new SLAPerformanceItem("Claim Process", 200, 45)
                );

                return new CaseSLAMetrics(
                    450L,
                    92.5,
                    32L,
                    "4h 22m",
                    attentionCases,
                    performanceItems
                );
            }).get();
        } catch (Exception e) {
            throw new RuntimeException("Failed to aggregate dashboard metrics", e);
        }
    }
}
