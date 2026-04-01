package vn.com.fecredit.bpm.core.api;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import vn.com.fecredit.bpm.core.domain.CheckinRequest;
import vn.com.fecredit.bpm.core.domain.EditMode;
import vn.com.fecredit.bpm.core.service.RuleCheckoutService;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/rules")
@RequiredArgsConstructor
public class RuleCheckoutController {

    private final RuleCheckoutService checkoutService;

    public record CheckoutRequest(EditMode mode, String branchName) {}
    public record BulkCheckinRequest(List<UUID> ruleIds, CheckinRequest checkin) {}

    @PostMapping("/{id}/checkout")
    public ResponseEntity<RuleResponse> checkout(
            @PathVariable UUID id,
            @RequestBody CheckoutRequest request) {
        // TODO: extract operatorId from SecurityContext
        String operatorId = "system";
        var rule = checkoutService.checkout(id, request.mode(), operatorId, request.branchName());
        return ResponseEntity.ok(RuleResponse.from(rule));
    }

    @PostMapping("/{id}/checkin")
    public ResponseEntity<RuleResponse> checkin(
            @PathVariable UUID id,
            @RequestBody CheckinRequest request) {
        String operatorId = "system";
        var rule = checkoutService.checkin(id, request, operatorId);
        return ResponseEntity.ok(RuleResponse.from(rule));
    }

    @PostMapping("/{id}/discard")
    public ResponseEntity<Void> discard(@PathVariable UUID id) {
        String operatorId = "system";
        checkoutService.discard(id, operatorId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/my-checkouts")
    public ResponseEntity<List<RuleResponse>> myCheckouts() {
        String operatorId = "system";
        var rules = checkoutService.getMyCheckouts(operatorId)
                .stream().map(RuleResponse::from).toList();
        return ResponseEntity.ok(rules);
    }

    @PostMapping("/bulk-checkin")
    public ResponseEntity<Integer> bulkCheckin(@RequestBody BulkCheckinRequest request) {
        String operatorId = "system";
        int count = checkoutService.bulkCheckin(request.ruleIds(), request.checkin(), operatorId);
        return ResponseEntity.ok(count);
    }
}
