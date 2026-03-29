package vn.com.fecredit.bpm.devops.repository;

import vn.com.fecredit.bpm.devops.domain.ApplicationDefinitionEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ApplicationDefinitionRepository extends JpaRepository<ApplicationDefinitionEntity, Long> {
    Optional<ApplicationDefinitionEntity> findByName(String name);
}
