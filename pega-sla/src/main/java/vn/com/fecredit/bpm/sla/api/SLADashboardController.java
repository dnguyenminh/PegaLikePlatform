package vn.com.fecredit.bpm.sla.api;

import vn.com.fecredit.bpm.sla.domain.SLAInstance;
import vn.com.fecredit.bpm.sla.domain.SLAStatus;
import vn.com.fecredit.bpm.sla.repository.SLAInstanceRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * SLA compliance dashboard REST API.
 *
 * <p>Endpoint: GET /api/v1/sla/dashboard
 * <p>Requirements: A14.2
 *
 * @see SLADashboardResponse
 */
@RestController
@RequestMapping("/api/v1/sla")
public class SLADashboardController {

    private final SLAInstanceRepository slaInstanceRepository;

    public SLADashboardController(SLAInstanceRepository slaInstanceRepository) {
        this.slaInstanceRepository = slaInstanceRepository;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<SLADashboardResponse> getDashboard() {
        List<SLAInstance> active = slaInstanceRepository.findByStatus(SLAStatus.ACTIVE);
        List<SLAInstance> paused = slaInstanceRepository.findByStatus(SLAStatus.PAUSED);
        List<SLAInstance> completed = slaInstanceRepository.findByStatus(SLAStatus.COMPLETED);
        List<SLAInstance> breached = slaInstanceRepository.findByStatus(SLAStatus.BREACHED);

        List<SLADashboardResponse.ActiveSLAItem> activeItems = active.stream()
                .map(inst -> new SLADashboardResponse.ActiveSLAItem(
                        inst.getId(),
                        inst.getAssignmentId(),
                        inst.getSlaRuleName(),
                        inst.getGoalAt(),
                        inst.getDeadlineAt(),
                        inst.getElapsedMs(),
                        inst.getCreatedAt()))
                .toList();

        var response = new SLADashboardResponse(
                active.size(),
                paused.size(),
                completed.size(),
                breached.size(),
                activeItems);

        return ResponseEntity.ok(response);
    }
}
