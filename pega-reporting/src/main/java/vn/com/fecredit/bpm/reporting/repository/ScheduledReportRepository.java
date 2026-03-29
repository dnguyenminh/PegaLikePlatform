package vn.com.fecredit.bpm.reporting.repository;

import vn.com.fecredit.bpm.reporting.domain.ScheduledReportEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ScheduledReportRepository extends JpaRepository<ScheduledReportEntity, Long> {
    List<ScheduledReportEntity> findByActive(Boolean active);
}
