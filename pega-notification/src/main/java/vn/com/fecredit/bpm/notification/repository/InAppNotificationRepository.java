package vn.com.fecredit.bpm.notification.repository;

import vn.com.fecredit.bpm.notification.domain.InAppNotificationEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface InAppNotificationRepository extends JpaRepository<InAppNotificationEntity, Long> {
    List<InAppNotificationEntity> findByOperatorIdAndIsReadFalseOrderByCreatedAtDesc(String operatorId);
}
