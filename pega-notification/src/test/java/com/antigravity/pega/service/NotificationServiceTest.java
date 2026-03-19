package com.antigravity.pega.service;

import com.antigravity.pega.domain.NotificationTemplateEntity;
import com.antigravity.pega.repository.InAppNotificationRepository;
import com.antigravity.pega.repository.NotificationLogRepository;
import com.antigravity.pega.repository.NotificationPreferenceRepository;
import com.antigravity.pega.repository.NotificationTemplateRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class NotificationServiceTest {

    @Mock private NotificationTemplateRepository templateRepository;
    @Mock private NotificationLogRepository logRepository;
    @Mock private InAppNotificationRepository inAppRepository;
    @Mock private NotificationPreferenceRepository preferenceRepository;

    @InjectMocks
    private NotificationService notificationService;

    @Test
    void testSendNotification_WithValidTemplate() {
        NotificationTemplateEntity template = new NotificationTemplateEntity();
        template.setSubject("Test Subject");
        template.setBodyTemplate("Hello ${name}");

        when(templateRepository.findByName("TestTemplate")).thenReturn(Optional.of(template));

        notificationService.sendNotification("TestTemplate", "user123", java.util.Map.of("name", "John"));

        verify(logRepository, times(1)).save(any());
    }
}
