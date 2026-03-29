package vn.com.fecredit.bpm.sla.api;

import vn.com.fecredit.bpm.sla.domain.SLAInstance;
import vn.com.fecredit.bpm.sla.domain.SLAStatus;
import vn.com.fecredit.bpm.sla.repository.SLAInstanceRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@ExtendWith(MockitoExtension.class)
class SLADashboardControllerTest {

    private MockMvc mockMvc;

    @Mock
    private SLAInstanceRepository slaInstanceRepository;

    @InjectMocks
    private SLADashboardController controller;

    @BeforeEach
    void setUp() {
        mockMvc = MockMvcBuilders.standaloneSetup(controller).build();
    }

    @Test
    void dashboard_returnsAggregatedStatistics() throws Exception {
        var active1 = buildInstance(SLAStatus.ACTIVE);
        var active2 = buildInstance(SLAStatus.ACTIVE);
        var paused1 = buildInstance(SLAStatus.PAUSED);
        var completed1 = buildInstance(SLAStatus.COMPLETED);
        var breached1 = buildInstance(SLAStatus.BREACHED);
        var breached2 = buildInstance(SLAStatus.BREACHED);

        when(slaInstanceRepository.findByStatus(SLAStatus.ACTIVE))
                .thenReturn(List.of(active1, active2));
        when(slaInstanceRepository.findByStatus(SLAStatus.PAUSED))
                .thenReturn(List.of(paused1));
        when(slaInstanceRepository.findByStatus(SLAStatus.COMPLETED))
                .thenReturn(List.of(completed1));
        when(slaInstanceRepository.findByStatus(SLAStatus.BREACHED))
                .thenReturn(List.of(breached1, breached2));

        mockMvc.perform(get("/api/v1/sla/dashboard"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalActive").value(2))
                .andExpect(jsonPath("$.totalPaused").value(1))
                .andExpect(jsonPath("$.totalCompleted").value(1))
                .andExpect(jsonPath("$.totalBreached").value(2))
                .andExpect(jsonPath("$.activeInstances.length()").value(2))
                .andExpect(jsonPath("$.activeInstances[0].slaRuleName").value("TestSLA"));
    }

    @Test
    void dashboard_emptyDatabase_returnsZeroCounts() throws Exception {
        when(slaInstanceRepository.findByStatus(SLAStatus.ACTIVE)).thenReturn(List.of());
        when(slaInstanceRepository.findByStatus(SLAStatus.PAUSED)).thenReturn(List.of());
        when(slaInstanceRepository.findByStatus(SLAStatus.COMPLETED)).thenReturn(List.of());
        when(slaInstanceRepository.findByStatus(SLAStatus.BREACHED)).thenReturn(List.of());

        mockMvc.perform(get("/api/v1/sla/dashboard"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalActive").value(0))
                .andExpect(jsonPath("$.totalPaused").value(0))
                .andExpect(jsonPath("$.totalCompleted").value(0))
                .andExpect(jsonPath("$.totalBreached").value(0))
                .andExpect(jsonPath("$.activeInstances").isEmpty());
    }

    private SLAInstance buildInstance(SLAStatus status) {
        var inst = new SLAInstance();
        inst.setId(UUID.randomUUID());
        inst.setAssignmentId(UUID.randomUUID());
        inst.setSlaRuleName("TestSLA");
        inst.setGoalAt(Instant.now().plusSeconds(3600));
        inst.setDeadlineAt(Instant.now().plusSeconds(7200));
        inst.setStatus(status);
        inst.setElapsedMs(0L);
        inst.setCreatedAt(Instant.now());
        return inst;
    }
}
