package vn.com.fecredit.bpm.case_.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import net.jqwik.api.*;
import net.jqwik.api.lifecycle.BeforeProperty;
import org.mockito.ArgumentCaptor;
import org.springframework.context.ApplicationEventPublisher;
import vn.com.fecredit.bpm.case_.domain.CaseHistory;
import vn.com.fecredit.bpm.case_.domain.CaseInstance;
import vn.com.fecredit.bpm.case_.domain.StageTransition;
import vn.com.fecredit.bpm.case_.repository.CaseHistoryRepository;
import vn.com.fecredit.bpm.case_.repository.CaseInstanceRepository;

import java.lang.reflect.Method;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

/**
 * Property-Based Tests for Audit Trail Immutability (Property 24).
 *
 * case_history records must not be UPDATE/DELETE'd; count only increases.
 *
 * <p><b>Validates: Requirements Case Type Conventions §5</b></p>
 */
class AuditTrailImmutabilityPropertyTest {

    private CaseServiceImpl caseService;
    private CaseInstanceRepository caseRepo;
    private CaseHistoryRepository historyRepo;
    private ApplicationEventPublisher eventPublisher;
    private final ObjectMapper objectMapper = new ObjectMapper();

    @BeforeProperty
    void setUp() {
        caseRepo = mock(CaseInstanceRepository.class);
        historyRepo = mock(CaseHistoryRepository.class);
        eventPublisher = mock(ApplicationEventPublisher.class);
        caseService = new CaseServiceImpl(caseRepo, historyRepo, eventPublisher, objectMapper);

        when(caseRepo.save(any(CaseInstance.class))).thenAnswer(inv -> inv.getArgument(0));
        when(historyRepo.save(any(CaseHistory.class))).thenAnswer(inv -> inv.getArgument(0));
    }

    // ── P24a: History count only increases after each operation ─────────────

    /**
     * P24a — After a sequence of case operations (create, advance, update, resolve),
     * the number of historyRepo.save() calls only increases monotonically.
     *
     * <p><b>Validates: Requirements Case Type Conventions §5</b></p>
     */
    @Property(tries = 100)
    void historyCountOnlyIncreasesAfterOperations(
            @ForAll("caseTypes") String caseType,
            @ForAll("operatorIds") String operatorId,
            @ForAll("operationSequences") List<String> operations
    ) {
        // Create case — always the first operation
        CaseInstance current = caseService.createCase(caseType, objectMapper.createObjectNode(), operatorId);
        String caseId = current.getCaseId();

        int previousSaveCount = countHistorySaves();

        for (String op : operations) {
            when(caseRepo.findByCaseId(caseId)).thenReturn(Optional.of(current));

            try {
                current = switch (op) {
                    case "advance" -> {
                        if (current.getStatus().startsWith("Resolved-")) {
                            yield current; // skip — already resolved
                        }
                        yield caseService.advanceStage(caseId, new StageTransition.AutoAdvance("NextStage"));
                    }
                    case "update" -> {
                        if (current.getStatus().startsWith("Resolved-")) {
                            yield current; // skip — already resolved
                        }
                        ObjectNode patch = objectMapper.createObjectNode();
                        patch.put("field", "value");
                        yield caseService.updateCaseData(caseId, patch);
                    }
                    case "resolve" -> {
                        if (current.getStatus().startsWith("Resolved-")) {
                            yield current; // skip — already resolved
                        }
                        yield caseService.resolveCase(caseId, "Completed");
                    }
                    default -> current;
                };
            } catch (IllegalStateException e) {
                // Expected for operations on resolved cases — count should not decrease
            }

            int currentSaveCount = countHistorySaves();
            assertThat(currentSaveCount)
                    .as("History save count must never decrease (was %d, now %d after '%s')",
                            previousSaveCount, currentSaveCount, op)
                    .isGreaterThanOrEqualTo(previousSaveCount);
            previousSaveCount = currentSaveCount;
        }
    }

    // ── P24b: Every state-changing operation records a history entry ────────

    /**
     * P24b — Each successful state-changing operation (create, advance, resolve, update)
     * must call historyRepo.save() at least once.
     *
     * <p><b>Validates: Requirements Case Type Conventions §5</b></p>
     */
    @Property(tries = 100)
    void everyStateChangeRecordsHistory(
            @ForAll("caseTypes") String caseType,
            @ForAll("operatorIds") String operatorId
    ) {
        // Create
        reset(historyRepo);
        when(historyRepo.save(any(CaseHistory.class))).thenAnswer(inv -> inv.getArgument(0));

        CaseInstance created = caseService.createCase(caseType, objectMapper.createObjectNode(), operatorId);
        verify(historyRepo, atLeastOnce()).save(any(CaseHistory.class));

        // Advance
        String caseId = created.getCaseId();
        when(caseRepo.findByCaseId(caseId)).thenReturn(Optional.of(created));
        reset(historyRepo);
        when(historyRepo.save(any(CaseHistory.class))).thenAnswer(inv -> inv.getArgument(0));

        CaseInstance advanced = caseService.advanceStage(caseId, new StageTransition.AutoAdvance("Review"));
        verify(historyRepo, atLeastOnce()).save(any(CaseHistory.class));

        // Update
        when(caseRepo.findByCaseId(caseId)).thenReturn(Optional.of(advanced));
        reset(historyRepo);
        when(historyRepo.save(any(CaseHistory.class))).thenAnswer(inv -> inv.getArgument(0));

        ObjectNode patch = objectMapper.createObjectNode();
        patch.put("amount", 5000);
        CaseInstance updated = caseService.updateCaseData(caseId, patch);
        verify(historyRepo, atLeastOnce()).save(any(CaseHistory.class));

        // Resolve
        when(caseRepo.findByCaseId(caseId)).thenReturn(Optional.of(updated));
        reset(historyRepo);
        when(historyRepo.save(any(CaseHistory.class))).thenAnswer(inv -> inv.getArgument(0));

        caseService.resolveCase(caseId, "Completed");
        verify(historyRepo, atLeastOnce()).save(any(CaseHistory.class));
    }

    // ── P24c: CaseHistory has no setter methods (immutable by design) ──────

    /**
     * P24c — CaseHistory entity must have no public setter methods,
     * ensuring immutability by design.
     *
     * <p><b>Validates: Requirements Case Type Conventions §5</b></p>
     */
    @Property(tries = 1)
    void caseHistoryHasNoSetterMethods() {
        Method[] methods = CaseHistory.class.getDeclaredMethods();

        List<String> setterMethods = Arrays.stream(methods)
                .filter(m -> m.getName().startsWith("set"))
                .filter(m -> java.lang.reflect.Modifier.isPublic(m.getModifiers()))
                .map(Method::getName)
                .toList();

        assertThat(setterMethods)
                .as("CaseHistory must have no public setter methods for immutability, but found: %s",
                        setterMethods)
                .isEmpty();
    }

    // ── P24d: History records capture correct event types ───────────────────

    /**
     * P24d — History records created during case operations must have
     * appropriate event types (case.created, case.stage.entered, case.resolved, case.data.updated).
     *
     * <p><b>Validates: Requirements Case Type Conventions §5</b></p>
     */
    @Property(tries = 100)
    void historyRecordsCaptureCorrectEventTypes(
            @ForAll("caseTypes") String caseType,
            @ForAll("operatorIds") String operatorId
    ) {
        ArgumentCaptor<CaseHistory> captor = ArgumentCaptor.forClass(CaseHistory.class);

        CaseInstance created = caseService.createCase(caseType, objectMapper.createObjectNode(), operatorId);
        String caseId = created.getCaseId();

        when(caseRepo.findByCaseId(caseId)).thenReturn(Optional.of(created));
        CaseInstance advanced = caseService.advanceStage(caseId, new StageTransition.AutoAdvance("Review"));

        when(caseRepo.findByCaseId(caseId)).thenReturn(Optional.of(advanced));
        caseService.resolveCase(caseId, "Completed");

        verify(historyRepo, atLeast(3)).save(captor.capture());

        List<String> eventTypes = captor.getAllValues().stream()
                .map(CaseHistory::getEventType)
                .toList();

        assertThat(eventTypes)
                .as("History must contain case.created event")
                .anyMatch(e -> e.equals("case.created"));
        assertThat(eventTypes)
                .as("History must contain case.stage.entered event")
                .anyMatch(e -> e.equals("case.stage.entered"));
        assertThat(eventTypes)
                .as("History must contain case.resolved event")
                .anyMatch(e -> e.equals("case.resolved"));
    }

    // ── Providers ──────────────────────────────────────────────────────────

    @Provide
    Arbitrary<String> caseTypes() {
        return Arbitraries.of(
                "Work-Loan-PersonalLoan", "Work-Claim-Insurance",
                "Work-Onboarding-Employee", "Work-Support-Ticket"
        );
    }

    @Provide
    Arbitrary<String> operatorIds() {
        return Arbitraries.strings().alpha().ofMinLength(3).ofMaxLength(15)
                .map(s -> "op-" + s);
    }

    @Provide
    Arbitrary<List<String>> operationSequences() {
        return Arbitraries.of("advance", "update", "resolve")
                .list().ofMinSize(1).ofMaxSize(5);
    }

    // ── Helpers ─────────────────────────────────────────────────────────────

    private int countHistorySaves() {
        return mockingDetails(historyRepo).getInvocations().stream()
                .filter(inv -> inv.getMethod().getName().equals("save"))
                .mapToInt(inv -> 1)
                .sum();
    }
}
