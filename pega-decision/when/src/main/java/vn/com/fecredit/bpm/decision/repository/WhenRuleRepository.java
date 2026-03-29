package vn.com.fecredit.bpm.decision.repository;

import vn.com.fecredit.bpm.decision.domain.rules.WhenRuleDefinition;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface WhenRuleRepository extends JpaRepository<WhenRuleDefinition, Long> {

    List<WhenRuleDefinition> findByClassName(String className);

    List<WhenRuleDefinition> findByNameAndClassName(String name, String className);

    List<WhenRuleDefinition> findByUsageContext(String usageContext);
}