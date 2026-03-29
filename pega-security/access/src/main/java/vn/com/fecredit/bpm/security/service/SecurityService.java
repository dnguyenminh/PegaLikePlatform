package vn.com.fecredit.bpm.security.service;

import vn.com.fecredit.bpm.security.domain.Operator;
import vn.com.fecredit.bpm.security.domain.AccessGroup;
import vn.com.fecredit.bpm.security.domain.AccessRole;
import vn.com.fecredit.bpm.security.repository.OperatorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class SecurityService {
    private final OperatorRepository operatorRepository;

    public List<Operator> getAllOperators() {
        return operatorRepository.findAll();
    }

    public Optional<Operator> getOperator(String operatorId) {
        return operatorRepository.findByOperatorId(operatorId);
    }

    @Transactional
    public Operator saveOperator(Operator operator) {
        // Enforce Base Rule Pattern defaults if missing
        if (operator.getRulesetName() == null) {
            operator.setRulesetName("Pega-Security");
        }
        if (operator.getRulesetVersion() == null) {
            operator.setRulesetVersion("01-01-01");
        }
        return operatorRepository.save(operator);
    }

    @Transactional
    public void deleteOperator(String operatorId) {
        operatorRepository.deleteById(operatorId);
    }
}
