package com.antigravity.pega.repository;

import com.antigravity.pega.domain.DeploymentArtifactEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DeploymentArtifactRepository extends JpaRepository<DeploymentArtifactEntity, Long> {
}
