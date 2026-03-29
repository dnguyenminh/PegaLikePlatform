package vn.com.fecredit.bpm.devops.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import vn.com.fecredit.bpm.devops.domain.RulesetEntity;

import java.util.Optional;

@Repository
public interface DevOpsRulesetRepository extends JpaRepository<RulesetEntity, Long> {

    Optional<RulesetEntity> findByName(String name);
}
