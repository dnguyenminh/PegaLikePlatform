package vn.com.fecredit.bpm.case_.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Captor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.context.ApplicationEventPublisher;
import vn.com.fecredit.bpm.case_.domain.*;
import vn.com.fecredit.bpm.case_.repository.CaseHistoryRepository;
import vn.com.fecredit.bpm.case_.repository.CaseInstanceRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CaseServiceImplTest {

    @Mock CaseInstanceRepository caseRepo;
    @Mock CaseHistoryRepository historyRepo;
    @Mock ApplicationEventPublisher eventPublisher;

    @Captor ArgumentCaptor<CaseInstance> caseCaptor;
    @Captor ArgumentCaptor<CaseHistory> historyCaptor;
    @Captor ArgumentCaptor<Object> eventCaptor;

    private CaseServiceImpl service;
    private final ObjectMapper mapper = new ObjectMapper();

    @BeforeEach
    void setUp() {
        service = new CaseServiceImpl(caseRepo, historyRepo, eventPublisher, mapper);
    }

    // ─── createCase ──────────────────────────────────────────

    @Nested
    @DisplayName("createCase")
    class CreateCase {

        @Test
        @DisplayName("should create case with status New and C-{seq} ID format")
        void createCase_setsNewStatusAndCaseIdFormat() {
            when(caseRepo.save(any(CaseInstance.class))).thenAnswer(inv -> inv.getArgument(0));
            when(historyRepo.save(any(CaseHistory.class))).thenAnswer(inv -> inv.getArgument(0));

            ObjectNode data = mapper.createObjectNode().put("amount", 50000);
            CaseInstance result = service.createCase("Work-Loan", data, "operator1");

            assertNotNull(result);
            assertTrue(result.getCaseId().startsWith("C-"), "caseId should start with C-");
            assertEquals("New", result.getStatus());
            assertEquals("Work-Loan", result.getCaseType());
            assertEquals("operator1", result.getCreatedBy());
            assertEquals(10, result.getUrgency());
            assertNotNull(result.getCreatedAt());
        }

        @Test
        @DisplayName("should record case.created history entry")
        void createCase_recordsHistory() {
            when(caseRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
            when(historyRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

            service.createCase("Work-Loan", null, "op1");

            verify(historyRepo).save(historyCaptor.capture());
            CaseHistory h = historyCaptor.getValue();
            assertEquals("case.created", h.getEventType());
            assertEquals("New", h.getNewValue());
            assertEquals("op1", h.getPerformedBy());
        }

        @Test
        @DisplayName("should publish CaseCreated domain event")
        void createCase_publishesEvent() {
            when(caseRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
            when(historyRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

            service.createCase("Work-Loan", null, "op1");

            verify(eventPublisher).publishEvent(eventCaptor.capture());
            assertInstanceOf(CaseEvent.CaseCreated.class, eventCaptor.getValue());
            var event = (CaseEvent.CaseCreated) eventCaptor.getValue();
            assertEquals("Work-Loan", event.caseType());
            assertEquals("op1", event.createdBy());
        }

        @Test
        @DisplayName("should handle null initialData gracefully")
        void createCase_nullData() {
            when(caseRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
            when(historyRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

            CaseInstance result = service.createCase("Work-Loan", null, "op1");
            assertNotNull(result.getCaseData());
        }
    }

    // ─── getCase ─────────────────────────────────────────────

    @Nested
    @DisplayName("getCase")
    class GetCase {

        @Test
        @DisplayName("should return case when found")
        void getCase_found() {
            var ci = buildCase("C-10001", "Open");
            when(caseRepo.findByCaseId("C-10001")).thenReturn(Optional.of(ci));

            CaseInstance result = service.getCase("C-10001");
            assertEquals("C-10001", result.getCaseId());
        }

        @Test
        @DisplayName("should throw when case not found")
        void getCase_notFound() {
            when(caseRepo.findByCaseId("C-99999")).thenReturn(Optional.empty());

            assertThrows(IllegalArgumentException.class,
                    () -> service.getCase("C-99999"));
        }
    }

    // ─── advanceStage ────────────────────────────────────────

    @Nested
    @DisplayName("advanceStage")
    class AdvanceStage {

        @Test
        @DisplayName("should advance stage with AutoAdvance")
        void advanceStage_auto() {
            var ci = buildCase("C-10001", "Open");
            ci.setCurrentStage("Review");
            when(caseRepo.findByCaseId("C-10001")).thenReturn(Optional.of(ci));
            when(caseRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
            when(historyRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

            var transition = new StageTransition.AutoAdvance("Approval");
            CaseInstance result = service.advanceStage("C-10001", transition);

            assertEquals("Approval", result.getCurrentStage());
        }

        @Test
        @DisplayName("should set status to Open when advancing from New")
        void advanceStage_fromNew_setsOpen() {
            var ci = buildCase("C-10001", "New");
            when(caseRepo.findByCaseId("C-10001")).thenReturn(Optional.of(ci));
            when(caseRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
            when(historyRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

            var transition = new StageTransition.AutoAdvance("Review");
            CaseInstance result = service.advanceStage("C-10001", transition);

            assertEquals("Open", result.getStatus());
            assertEquals("Review", result.getCurrentStage());
        }

        @Test
        @DisplayName("should record stage.entered history")
        void advanceStage_recordsHistory() {
            var ci = buildCase("C-10001", "Open");
            ci.setCurrentStage("Review");
            when(caseRepo.findByCaseId("C-10001")).thenReturn(Optional.of(ci));
            when(caseRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
            when(historyRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

            service.advanceStage("C-10001", new StageTransition.ManualAdvance("Approval", "MANAGER"));

            verify(historyRepo).save(historyCaptor.capture());
            CaseHistory h = historyCaptor.getValue();
            assertEquals("case.stage.entered", h.getEventType());
            assertEquals("Review", h.getOldValue());
            assertEquals("Approval", h.getNewValue());
        }

        @Test
        @DisplayName("should publish StageEntered event")
        void advanceStage_publishesEvent() {
            var ci = buildCase("C-10001", "Open");
            ci.setCurrentStage("Review");
            when(caseRepo.findByCaseId("C-10001")).thenReturn(Optional.of(ci));
            when(caseRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
            when(historyRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

            service.advanceStage("C-10001", new StageTransition.AutoAdvance("Approval"));

            verify(eventPublisher).publishEvent(eventCaptor.capture());
            assertInstanceOf(CaseEvent.StageEntered.class, eventCaptor.getValue());
            var event = (CaseEvent.StageEntered) eventCaptor.getValue();
            assertEquals("Approval", event.stage());
            assertEquals("Review", event.previousStage());
        }

        @Test
        @DisplayName("should reject advance on resolved case")
        void advanceStage_resolvedCase_throws() {
            var ci = buildCase("C-10001", "Resolved-Completed");
            when(caseRepo.findByCaseId("C-10001")).thenReturn(Optional.of(ci));

            assertThrows(IllegalStateException.class,
                    () -> service.advanceStage("C-10001",
                            new StageTransition.AutoAdvance("Next")));
        }

        @Test
        @DisplayName("should handle ConditionalAdvance transition details")
        void advanceStage_conditional() {
            var ci = buildCase("C-10001", "Open");
            when(caseRepo.findByCaseId("C-10001")).thenReturn(Optional.of(ci));
            when(caseRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
            when(historyRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

            var transition = new StageTransition.ConditionalAdvance("Approval", ".amount > 100000");
            CaseInstance result = service.advanceStage("C-10001", transition);

            assertEquals("Approval", result.getCurrentStage());
            verify(historyRepo).save(historyCaptor.capture());
            assertNotNull(historyCaptor.getValue().getDetails());
        }
    }

    // ─── updateCaseData ──────────────────────────────────────

    @Nested
    @DisplayName("updateCaseData")
    class UpdateCaseData {

        @Test
        @DisplayName("should merge patch data into existing case data")
        void updateCaseData_merges() {
            var ci = buildCase("C-10001", "Open");
            ObjectNode existing = mapper.createObjectNode().put("name", "Test");
            ci.setCaseData(existing);
            when(caseRepo.findByCaseId("C-10001")).thenReturn(Optional.of(ci));
            when(caseRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
            when(historyRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

            ObjectNode patch = mapper.createObjectNode().put("amount", 50000);
            CaseInstance result = service.updateCaseData("C-10001", patch);

            JsonNode data = result.getCaseData();
            assertEquals("Test", data.get("name").asText());
            assertEquals(50000, data.get("amount").asInt());
        }

        @Test
        @DisplayName("should record data.updated history")
        void updateCaseData_recordsHistory() {
            var ci = buildCase("C-10001", "Open");
            ci.setCaseData(mapper.createObjectNode());
            when(caseRepo.findByCaseId("C-10001")).thenReturn(Optional.of(ci));
            when(caseRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
            when(historyRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

            service.updateCaseData("C-10001", mapper.createObjectNode().put("x", 1));

            verify(historyRepo).save(historyCaptor.capture());
            assertEquals("case.data.updated", historyCaptor.getValue().getEventType());
        }

        @Test
        @DisplayName("should reject update on resolved case")
        void updateCaseData_resolvedCase_throws() {
            var ci = buildCase("C-10001", "Resolved-Rejected");
            when(caseRepo.findByCaseId("C-10001")).thenReturn(Optional.of(ci));

            assertThrows(IllegalStateException.class,
                    () -> service.updateCaseData("C-10001", mapper.createObjectNode()));
        }
    }

    // ─── resolveCase ─────────────────────────────────────────

    @Nested
    @DisplayName("resolveCase")
    class ResolveCase {

        @Test
        @DisplayName("should set status to Resolved-{resolution}")
        void resolveCase_setsStatus() {
            var ci = buildCase("C-10001", "Open");
            when(caseRepo.findByCaseId("C-10001")).thenReturn(Optional.of(ci));
            when(caseRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
            when(historyRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

            CaseInstance result = service.resolveCase("C-10001", "Completed");

            assertEquals("Resolved-Completed", result.getStatus());
            assertNotNull(result.getResolvedAt());
        }

        @Test
        @DisplayName("should record case.resolved history")
        void resolveCase_recordsHistory() {
            var ci = buildCase("C-10001", "Open");
            when(caseRepo.findByCaseId("C-10001")).thenReturn(Optional.of(ci));
            when(caseRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
            when(historyRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

            service.resolveCase("C-10001", "Rejected");

            verify(historyRepo).save(historyCaptor.capture());
            CaseHistory h = historyCaptor.getValue();
            assertEquals("case.resolved", h.getEventType());
            assertEquals("Open", h.getOldValue());
            assertEquals("Resolved-Rejected", h.getNewValue());
        }

        @Test
        @DisplayName("should publish CaseResolved event")
        void resolveCase_publishesEvent() {
            var ci = buildCase("C-10001", "Open");
            when(caseRepo.findByCaseId("C-10001")).thenReturn(Optional.of(ci));
            when(caseRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
            when(historyRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

            service.resolveCase("C-10001", "Withdrawn");

            verify(eventPublisher).publishEvent(eventCaptor.capture());
            assertInstanceOf(CaseEvent.CaseResolved.class, eventCaptor.getValue());
            assertEquals("Withdrawn", ((CaseEvent.CaseResolved) eventCaptor.getValue()).resolution());
        }

        @Test
        @DisplayName("should reject resolving already resolved case")
        void resolveCase_alreadyResolved_throws() {
            var ci = buildCase("C-10001", "Resolved-Completed");
            when(caseRepo.findByCaseId("C-10001")).thenReturn(Optional.of(ci));

            assertThrows(IllegalStateException.class,
                    () -> service.resolveCase("C-10001", "Rejected"));
        }
    }

    // ─── worklist / workbasket ───────────────────────────────

    @Nested
    @DisplayName("worklist and workbasket")
    class WorklistWorkbasket {

        @Test
        @DisplayName("getWorklist delegates to repository")
        void getWorklist() {
            var ci = buildCase("C-10001", "Open");
            when(caseRepo.findByAssignedToAndStatusNot("op1", "Resolved-%"))
                    .thenReturn(List.of(ci));

            List<CaseInstance> result = service.getWorklist("op1");
            assertEquals(1, result.size());
        }

        @Test
        @DisplayName("getWorkbasket delegates to repository")
        void getWorkbasket() {
            var ci = buildCase("C-10001", "Open");
            when(caseRepo.findByWorkQueueAndStatusNot("queue1", "Resolved-%"))
                    .thenReturn(List.of(ci));

            List<CaseInstance> result = service.getWorkbasket("queue1");
            assertEquals(1, result.size());
        }
    }

    // ─── getCaseHistory ──────────────────────────────────────

    @Nested
    @DisplayName("getCaseHistory")
    class GetCaseHistory {

        @Test
        @DisplayName("should return history ordered by performedAt")
        void getCaseHistory_ordered() {
            var h1 = new CaseHistory("C-10001", "case.created", null, "New", "op1", null);
            var h2 = new CaseHistory("C-10001", "case.resolved", "Open", "Resolved-Completed", "op1", null);
            when(historyRepo.findByCaseIdOrderByPerformedAtAsc("C-10001"))
                    .thenReturn(List.of(h1, h2));

            List<CaseHistory> result = service.getCaseHistory("C-10001");
            assertEquals(2, result.size());
            assertEquals("case.created", result.get(0).getEventType());
            assertEquals("case.resolved", result.get(1).getEventType());
        }
    }

    // ─── Audit trail completeness ────────────────────────────

    @Nested
    @DisplayName("audit trail")
    class AuditTrail {

        @Test
        @DisplayName("full lifecycle should produce 4 history entries")
        void fullLifecycle_auditTrail() {
            // Setup: create → advance → update data → resolve
            when(caseRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
            when(historyRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

            // Create
            CaseInstance ci = service.createCase("Work-Loan", null, "op1");
            when(caseRepo.findByCaseId(ci.getCaseId())).thenReturn(Optional.of(ci));

            // Advance
            service.advanceStage(ci.getCaseId(), new StageTransition.AutoAdvance("Review"));

            // Update data
            service.updateCaseData(ci.getCaseId(), mapper.createObjectNode().put("x", 1));

            // Resolve
            service.resolveCase(ci.getCaseId(), "Completed");

            // Verify 4 history entries saved
            verify(historyRepo, times(4)).save(any(CaseHistory.class));
        }
    }

    // ─── Helper ──────────────────────────────────────────────

    private CaseInstance buildCase(String caseId, String status) {
        var ci = new CaseInstance(caseId, "Work-Loan", mapper.createObjectNode(),
                UUID.fromString("00000000-0000-0000-0000-000000000001"), "op1");
        ci.setStatus(status);
        return ci;
    }
}
