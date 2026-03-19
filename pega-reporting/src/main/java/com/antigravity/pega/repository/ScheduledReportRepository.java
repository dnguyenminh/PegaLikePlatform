package com.antigravity.pega.repository;

import com.antigravity.pega.domain.ScheduledReportEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ScheduledReportRepository extends JpaRepository<ScheduledReportEntity, Long> {
    List<ScheduledReportEntity> findByActive(Boolean active);
}
