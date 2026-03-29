package vn.com.fecredit.bpm.notification.repository;

import vn.com.fecredit.bpm.notification.domain.NotificationPreferenceEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NotificationPreferenceRepository extends JpaRepository<NotificationPreferenceEntity, String> {
}
