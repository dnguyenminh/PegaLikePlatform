package vn.com.fecredit.bpm.security.repository;

import vn.com.fecredit.bpm.security.domain.security.AccessGroupDefinition;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AccessGroupDefinitionRepository extends JpaRepository<AccessGroupDefinition, Long> {
    Optional<AccessGroupDefinition> findByName(String name);
    List<AccessGroupDefinition> findByApplicationName(String applicationName);
}