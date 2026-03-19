package com.antigravity.pega.service;

import com.antigravity.pega.domain.ScheduledReportEntity;
import com.antigravity.pega.repository.ScheduledReportRepository;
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
    @Mock private NotificationService notificationService;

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
