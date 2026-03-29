package vn.com.fecredit.bpm.notification.repository;

import vn.com.fecredit.bpm.notification.domain.NotificationLogEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NotificationLogRepository extends JpaRepository<NotificationLogEntity, Long> {
}
