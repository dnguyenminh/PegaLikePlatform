package vn.com.fecredit.bpm.reporting.repository;

import vn.com.fecredit.bpm.reporting.domain.ReportDefinition;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface ReportRepository extends JpaRepository<ReportDefinition, Long> {
    Optional<ReportDefinition> findByName(String name);
}
