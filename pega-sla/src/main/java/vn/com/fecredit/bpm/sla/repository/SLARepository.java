package vn.com.fecredit.bpm.sla.repository;

import vn.com.fecredit.bpm.sla.domain.sla.SLADefinition;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SLARepository extends JpaRepository<SLADefinition, Long> {
    Optional<SLADefinition> findByName(String name);
    List<SLADefinition> findBySlaType(String slaType);
}