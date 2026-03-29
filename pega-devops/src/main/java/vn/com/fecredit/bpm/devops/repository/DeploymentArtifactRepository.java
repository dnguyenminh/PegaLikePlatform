package vn.com.fecredit.bpm.devops.repository;

import vn.com.fecredit.bpm.devops.domain.DeploymentArtifactEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DeploymentArtifactRepository extends JpaRepository<DeploymentArtifactEntity, Long> {
}
