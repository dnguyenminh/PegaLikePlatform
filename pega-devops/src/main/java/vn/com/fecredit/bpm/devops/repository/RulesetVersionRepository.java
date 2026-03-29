package vn.com.fecredit.bpm.devops.repository;

import vn.com.fecredit.bpm.devops.domain.RulesetVersionEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.List;

public interface RulesetVersionRepository extends JpaRepository<RulesetVersionEntity, Long> {
    Optional<RulesetVersionEntity> findByRulesetNameAndVersion(String rulesetName, String version);
    List<RulesetVersionEntity> findByRulesetIdOrderByVersionDesc(Long rulesetId);
}
