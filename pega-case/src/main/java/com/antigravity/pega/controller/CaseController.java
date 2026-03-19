package com.antigravity.pega.controller;

import com.antigravity.pega.domain.Case;
import com.antigravity.pega.service.CaseService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/cases")
@CrossOrigin(origins = "*")
public class CaseController {

    private final CaseService caseService;

    public CaseController(CaseService caseService) {
        this.caseService = caseService;
    }

    @GetMapping("/worklist")
    public List<Case> getMyWorklist(@RequestParam(defaultValue = "Worker1") String userId) {
        return caseService.getMyWorklist(userId);
    }

    @GetMapping("/{id}")
    public Case getCaseDetails(@PathVariable String id) {
        return caseService.getCaseDetails(id);
    }
}
