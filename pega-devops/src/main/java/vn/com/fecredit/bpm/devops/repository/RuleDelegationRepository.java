package vn.com.fecredit.bpm.devops.repository;

import vn.com.fecredit.bpm.devops.domain.RuleDelegationEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RuleDelegationRepository extends JpaRepository<RuleDelegationEntity, Long> {
    List<RuleDelegationEntity> findByOperatorId(String operatorId);
}
