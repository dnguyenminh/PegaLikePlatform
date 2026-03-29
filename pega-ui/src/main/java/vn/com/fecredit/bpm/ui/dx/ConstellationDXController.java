package vn.com.fecredit.bpm.ui.dx;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Constellation DX API controller.
 * GET /api/dx/view/{name} — resolve view metadata + data + actions
 * POST /api/dx/case/{id}/view — submit form, execute flow action, return next view
 */
@RestController
@RequestMapping("/api/dx")
public class ConstellationDXController {

    private final DXService dxService;

    public ConstellationDXController(DXService dxService) {
        this.dxService = dxService;
    }

    @GetMapping("/view/{name}")
    public ResponseEntity<DXViewResponse> getView(
            @PathVariable String name,
            @RequestParam(required = false) String caseId) {
        return ResponseEntity.ok(dxService.buildViewResponse(name, caseId));
    }

    @PostMapping("/case/{caseId}/view")
    public ResponseEntity<DXViewResponse> submitAndAdvance(
            @PathVariable String caseId,
            @RequestBody DXSubmitRequest request) {
        return ResponseEntity.ok(dxService.submitAndGetNextView(caseId, request));
    }
}
