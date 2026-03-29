package vn.com.fecredit.bpm.reporting.controller;

import vn.com.fecredit.bpm.sla.dto.CaseSLAMetrics;
import vn.com.fecredit.bpm.reporting.service.DashboardService;
import org.springframework.web.bind.annotation.GetMapping;
import java.util.Map;
import java.util.List;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*") // For development simplicity
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/sla")
    public CaseSLAMetrics getSlaMetrics() {
        return dashboardService.getSlaMetrics();
    }

    @GetMapping("/stats")
    public Map<String, Object> getStats() {
        return Map.of(
            "totalCases", 1250,
            "activeUsers", 45,
            "openTasks", 320,
            "slaCompliance", 94.5
        );
    }

    @GetMapping("/activity")
    public List<Map<String, Object>> getActivity() {
        return List.of(
            Map.of("timestamp", "2024-03-20T10:15:00Z", "user", "admin", "action", "Case Created", "description", "Loan-5001 created"),
            Map.of("timestamp", "2024-03-20T10:20:00Z", "user", "manager", "action", "Rule Updated", "description", "ApprovalThreshold modified")
        );
    }
}
