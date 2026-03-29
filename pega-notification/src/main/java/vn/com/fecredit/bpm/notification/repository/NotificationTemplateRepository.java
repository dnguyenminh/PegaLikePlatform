package vn.com.fecredit.bpm.notification.repository;

import vn.com.fecredit.bpm.notification.domain.NotificationTemplateEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface NotificationTemplateRepository extends JpaRepository<NotificationTemplateEntity, Long> {
    Optional<NotificationTemplateEntity> findByName(String name);
}
