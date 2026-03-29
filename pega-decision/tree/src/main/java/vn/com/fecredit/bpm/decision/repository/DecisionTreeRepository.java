package vn.com.fecredit.bpm.decision.repository;

import vn.com.fecredit.bpm.decision.domain.rules.DecisionTreeDefinition;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DecisionTreeRepository extends JpaRepository<DecisionTreeDefinition, Long> {

    List<DecisionTreeDefinition> findByClassName(String className);

    Optional<DecisionTreeDefinition> findByNameAndClassName(String name, String className);

    List<DecisionTreeDefinition> findByRulesetName(String rulesetName);
}