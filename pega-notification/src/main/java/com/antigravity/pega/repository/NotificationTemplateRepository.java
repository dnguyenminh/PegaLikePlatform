package com.antigravity.pega.repository;

import com.antigravity.pega.domain.NotificationTemplateEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface NotificationTemplateRepository extends JpaRepository<NotificationTemplateEntity, Long> {
    Optional<NotificationTemplateEntity> findByName(String name);
}
