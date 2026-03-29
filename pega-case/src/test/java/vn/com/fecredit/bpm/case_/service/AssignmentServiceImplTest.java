package vn.com.fecredit.bpm.case_.service;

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
import vn.com.fecredit.bpm.case_.repository.AssignmentRepository;
import vn.com.fecredit.bpm.case_.repository.CaseHistoryRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AssignmentServiceImplTest {

    @Mock AssignmentRepository assignmentRepo;
    @Mock CaseHistoryRepository historyRepo;
    @Mock ApplicationEventPublisher eventPublisher;

    @Captor ArgumentCaptor<Assignment> assignmentCaptor;
    @Captor ArgumentCaptor<CaseHistory> historyCaptor;
    @Captor ArgumentCaptor<Object> eventCaptor;

    private AssignmentServiceImpl service;

    @BeforeEach
    void setUp() {
        service = new AssignmentServiceImpl(assignmentRepo, historyRepo, eventPublisher);
    }

    @Nested
    @DisplayName("createAssignment")
    class CreateAssignment {

        @Test
        @DisplayName("ToWorklist router assigns to specific operator")
        void toWorklist() {
            when(assignmentRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
            when(historyRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

            var router = new AssignmentRouter.ToWorklist("operator1");
            Assignment result = service.createAssignment("C-10001", "MainFlow", "Step1", router);

            assertEquals("operator1", result.getAssignedTo());
            assertNull(result.getWorkQueue());
            assertEquals(AssignmentStatus.OPEN, result.getStatus());
        }

        @Test
        @DisplayName("ToWorkbasket router assigns to work queue")
        void toWorkbasket() {
            when(assignmentRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
            when(historyRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

            var router = new AssignmentRouter.ToWorkbasket("ApprovalQueue");
            Assignment result = service.createAssignment("C-10001", "MainFlow", "Step1", router);

            assertNull(result.getAssignedTo());
            assertEquals("ApprovalQueue", result.getWorkQueue());
        }

        @Test
        @DisplayName("ToSkilledGroup router assigns to queue")
        void toSkilledGroup() {
            when(assignmentRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
            when(historyRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

            var router = new AssignmentRouter.ToSkilledGroup("Java", "DevQueue");
            Assignment result = service.createAssignment("C-10001", "MainFlow", "Step1", router);

            assertEquals("DevQueue", result.getWorkQueue());
        }

        @Test
        @DisplayName("RoundRobin router distributes across operators")
        void roundRobin() {
            when(assignmentRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
            when(historyRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

            var router = new AssignmentRouter.RoundRobin(List.of("op1", "op2", "op3"));

            Assignment r1 = service.createAssignment("C-10001", "Flow", "S1", router);
            Assignment r2 = service.createAssignment("C-10002", "Flow", "S1", router);

            // Both should have an assigned operator from the list
            assertNotNull(r1.getAssignedTo());
            assertNotNull(r2.getAssignedTo());
            assertTrue(List.of("op1", "op2", "op3").contains(r1.getAssignedTo()));
            assertTrue(List.of("op1", "op2", "op3").contains(r2.getAssignedTo()));
        }

        @Test
        @DisplayName("should record case.assigned history")
        void recordsHistory() {
            when(assignmentRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
            when(historyRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

            service.createAssignment("C-10001", "Flow", "S1",
                    new AssignmentRouter.ToWorklist("op1"));

            verify(historyRepo).save(historyCaptor.capture());
            assertEquals("case.assigned", historyCaptor.getValue().getEventType());
            assertEquals("op1", historyCaptor.getValue().getNewValue());
        }

        @Test
        @DisplayName("should publish CaseAssigned event")
        void publishesEvent() {
            when(assignmentRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));
            when(historyRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

            service.createAssignment("C-10001", "Flow", "S1",
                    new AssignmentRouter.ToWorklist("op1"));

            verify(eventPublisher).publishEvent(eventCaptor.capture());
            assertInstanceOf(CaseEvent.CaseAssigned.class, eventCaptor.getValue());
        }
    }

    @Nested
    @DisplayName("completeAssignment")
    class CompleteAssignment {

        @Test
        @DisplayName("should complete OPEN assignment")
        void completeOpen() {
            var assignment = new Assignment("C-10001", "Flow", "S1");
            assignment.setAssignedTo("op1");
            when(assignmentRepo.findById(any(UUID.class))).thenReturn(Optional.of(assignment));
            when(assignmentRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

            UUID id = UUID.randomUUID();
            Assignment result = service.completeAssignment(id);

            assertEquals(AssignmentStatus.COMPLETED, result.getStatus());
            assertNotNull(result.getCompletedAt());
        }

        @Test
        @DisplayName("should reject completing non-OPEN assignment")
        void completeNonOpen_throws() {
            var assignment = new Assignment("C-10001", "Flow", "S1");
            assignment.setStatus(AssignmentStatus.COMPLETED);
            when(assignmentRepo.findById(any(UUID.class))).thenReturn(Optional.of(assignment));

            assertThrows(IllegalStateException.class,
                    () -> service.completeAssignment(UUID.randomUUID()));
        }

        @Test
        @DisplayName("should throw when assignment not found")
        void notFound_throws() {
            when(assignmentRepo.findById(any(UUID.class))).thenReturn(Optional.empty());

            assertThrows(IllegalArgumentException.class,
                    () -> service.completeAssignment(UUID.randomUUID()));
        }
    }

    @Nested
    @DisplayName("getWorklist / getWorkbasket")
    class Queries {

        @Test
        @DisplayName("getWorklist returns OPEN assignments for operator")
        void getWorklist() {
            var a = new Assignment("C-10001", "Flow", "S1");
            a.setAssignedTo("op1");
            when(assignmentRepo.findByAssignedToAndStatus("op1", AssignmentStatus.OPEN))
                    .thenReturn(List.of(a));

            List<Assignment> result = service.getWorklist("op1");
            assertEquals(1, result.size());
            assertEquals("op1", result.get(0).getAssignedTo());
        }

        @Test
        @DisplayName("getWorkbasket returns OPEN assignments for queue")
        void getWorkbasket() {
            var a = new Assignment("C-10001", "Flow", "S1");
            a.setWorkQueue("ApprovalQueue");
            when(assignmentRepo.findByWorkQueueAndStatus("ApprovalQueue", AssignmentStatus.OPEN))
                    .thenReturn(List.of(a));

            List<Assignment> result = service.getWorkbasket("ApprovalQueue");
            assertEquals(1, result.size());
            assertEquals("ApprovalQueue", result.get(0).getWorkQueue());
        }
    }
}
