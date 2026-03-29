package vn.com.fecredit.bpm.notification.service;

import vn.com.fecredit.bpm.notification.domain.NotificationTemplateEntity;
import vn.com.fecredit.bpm.notification.repository.InAppNotificationRepository;
import vn.com.fecredit.bpm.notification.repository.NotificationLogRepository;
import vn.com.fecredit.bpm.notification.repository.NotificationPreferenceRepository;
import vn.com.fecredit.bpm.notification.repository.NotificationTemplateRepository;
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
