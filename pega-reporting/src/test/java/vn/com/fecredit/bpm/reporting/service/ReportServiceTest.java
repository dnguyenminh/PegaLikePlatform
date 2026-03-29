package vn.com.fecredit.bpm.reporting.service;

import vn.com.fecredit.bpm.reporting.domain.ScheduledReportEntity;
import vn.com.fecredit.bpm.reporting.repository.ScheduledReportRepository;
import vn.com.fecredit.bpm.notification.service.NotificationService;
import jakarta.persistence.EntityManager;
import vn.com.fecredit.bpm.reporting.repository.ReportRepository;
import vn.com.fecredit.bpm.sla.engine.SLAEngine;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class ReportServiceTest {

    @Mock private ScheduledReportRepository scheduledReportRepository;
    @Mock private ReportRepository reportRepository;
    @Mock private NotificationService notificationService;
    @Mock private EntityManager entityManager;
    @Mock private SLAEngine slaEngine;

    @InjectMocks
    private ReportService reportService;

    @Test
    void testRunScheduledReports_TriggersNotifications() {
        ScheduledReportEntity report = ScheduledReportEntity.builder()
                .operatorId("Manager1")
                .deliveryChannel("EMAIL")
                .active(true)
                .build();
        
        when(scheduledReportRepository.findAll()).thenReturn(List.of(report));
        
        reportService.runScheduledReports();
        
        verify(notificationService, atLeastOnce()).sendNotification(any(), any(), any());
    }
}
