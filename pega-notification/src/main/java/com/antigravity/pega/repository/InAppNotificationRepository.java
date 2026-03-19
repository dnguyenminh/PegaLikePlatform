package com.antigravity.pega.repository;

import com.antigravity.pega.domain.InAppNotificationEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface InAppNotificationRepository extends JpaRepository<InAppNotificationEntity, Long> {
    List<InAppNotificationEntity> findByOperatorIdAndIsReadFalseOrderByCreatedAtDesc(String operatorId);
}
