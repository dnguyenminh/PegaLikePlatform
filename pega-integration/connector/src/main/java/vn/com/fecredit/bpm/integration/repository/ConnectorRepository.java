package vn.com.fecredit.bpm.integration.repository;

import vn.com.fecredit.bpm.integration.domain.integration.ConnectorDefinition;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ConnectorRepository extends JpaRepository<ConnectorDefinition, Long> {
    Optional<ConnectorDefinition> findByName(String name);
    List<ConnectorDefinition> findByConnectorType(String connectorType);
}