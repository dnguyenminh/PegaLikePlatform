package vn.com.fecredit.bpm.decision.repository;

import vn.com.fecredit.bpm.decision.domain.rules.DecisionTableDefinition;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DecisionTableRepository extends JpaRepository<DecisionTableDefinition, Long> {

    List<DecisionTableDefinition> findByClassName(String className);

    Optional<DecisionTableDefinition> findByNameAndClassName(String name, String className);

    List<DecisionTableDefinition> findByRulesetName(String rulesetName);

    List<DecisionTableDefinition> findByClassNameAndRulesetNameOrderByRulesetVersionDesc(
            String className, String rulesetName);
}