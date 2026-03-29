package vn.com.fecredit.bpm.security.controller;

import vn.com.fecredit.bpm.security.domain.Operator;
import vn.com.fecredit.bpm.security.service.SecurityService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/security")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class SecurityController {
    private final SecurityService securityService;

    @GetMapping("/operators")
    public List<Operator> getAllOperators() {
        return securityService.getAllOperators();
    }

    @GetMapping("/operators/{id}")
    public ResponseEntity<Operator> getOperator(@PathVariable String id) {
        return securityService.getOperator(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/operators")
    public Operator createOperator(@RequestBody Operator operator) {
        return securityService.saveOperator(operator);
    }

    @DeleteMapping("/operators/{id}")
    public ResponseEntity<Void> deleteOperator(@PathVariable String id) {
        securityService.deleteOperator(id);
        return ResponseEntity.ok().build();
    }
}
