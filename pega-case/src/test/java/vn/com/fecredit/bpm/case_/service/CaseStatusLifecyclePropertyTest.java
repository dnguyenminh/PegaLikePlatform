package vn.com.fecredit.bpm.case_.service;

import com.fasterxml.jackson.databind.JsonNode;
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

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

/**
 * Property-Based Tests for Case Status Lifecycle Validity (Property 23).
 *
 * Lifecycle: New → Open/Pending-* → Resolved-*, no transition from Resolved-*.
 *
 * <p><b>Validates: Requirements D3.3, Case Type Conventions §1</b></p>
 */
class CaseStatusLifecyclePropertyTest {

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

        // Default: save returns the argument
        when(caseRepo.save(any(CaseInstance.class))).thenAnswer(inv -> inv.getArgument(0));
        when(historyRepo.save(any(CaseHistory.class))).thenAnswer(inv -> inv.getArgument(0));
    }

    // ── P23a: New case always starts with status "New" ─────────────────────

    /**
     * P23a — createCase always produces a CaseInstance with status "New".
     *
     * <p><b>Validates: Requirements D3.3, Case Type Conventions §1</b></p>
     */
    @Property(tries = 100)
    void newCaseAlwaysStartsWithStatusNew(
            @ForAll("caseTypes") String caseType,
            @ForAll("operatorIds") String operatorId
    ) {
        CaseInstance created = caseService.createCase(caseType, objectMapper.createObjectNode(), operatorId);

        assertThat(created.getStatus())
                .as("Newly created case must have status 'New'")
                .isEqualTo("New");
    }

    // ── P23b: advanceStage from New sets status to Open ────────────────────

    /**
     * P23b — advanceStage on a "New" case transitions status to "Open".
     *
     * <p><b>Validates: Requirements D3.3, Case Type Conventions §1</b></p>
     */
    @Property(tries = 100)
    void advanceStageFromNewSetsStatusToOpen(
            @ForAll("caseTypes") String caseType,
            @ForAll("operatorIds") String operatorId,
            @ForAll("stageNames") String nextStage
    ) {
        CaseInstance created = caseService.createCase(caseType, objectMapper.createObjectNode(), operatorId);
        String caseId = created.getCaseId();

        when(caseRepo.findByCaseId(caseId)).thenReturn(Optional.of(created));

        CaseInstance advanced = caseService.advanceStage(caseId, new StageTransition.AutoAdvance(nextStage));

        assertThat(advanced.getStatus())
                .as("advanceStage from 'New' must set status to 'Open'")
                .isEqualTo("Open");
    }

    // ── P23c: resolveCase sets status to Resolved-{resolution} ─────────────

    /**
     * P23c — resolveCase on a non-resolved case sets status to "Resolved-{resolution}".
     *
     * <p><b>Validates: Requirements D3.3, Case Type Conventions §1</b></p>
     */
    @Property(tries = 100)
    void resolveCaseSetsResolvedStatus(
            @ForAll("caseTypes") String caseType,
            @ForAll("operatorIds") String operatorId,
            @ForAll("resolutions") String resolution
    ) {
        CaseInstance created = caseService.createCase(caseType, objectMapper.createObjectNode(), operatorId);
        String caseId = created.getCaseId();

        // Advance to Open first
        when(caseRepo.findByCaseId(caseId)).thenReturn(Optional.of(created));
        CaseInstance opened = caseService.advanceStage(caseId, new StageTransition.AutoAdvance("Stage1"));

        when(caseRepo.findByCaseId(caseId)).thenReturn(Optional.of(opened));
        CaseInstance resolved = caseService.resolveCase(caseId, resolution);

        assertThat(resolved.getStatus())
                .as("resolveCase must set status to 'Resolved-{resolution}'")
                .isEqualTo("Resolved-" + resolution);
    }

    // ── P23d: Resolved case rejects advanceStage ───────────────────────────

    /**
     * P23d — Once a case is Resolved-*, advanceStage must throw IllegalStateException.
     *
     * <p><b>Validates: Requirements D3.3, Case Type Conventions §1</b></p>
     */
    @Property(tries = 100)
    void resolvedCaseRejectsAdvanceStage(
            @ForAll("caseTypes") String caseType,
            @ForAll("operatorIds") String operatorId,
            @ForAll("resolutions") String resolution,
            @ForAll("stageNames") String nextStage
    ) {
        CaseInstance created = caseService.createCase(caseType, objectMapper.createObjectNode(), operatorId);
        String caseId = created.getCaseId();

        // Advance to Open, then resolve
        when(caseRepo.findByCaseId(caseId)).thenReturn(Optional.of(created));
        CaseInstance opened = caseService.advanceStage(caseId, new StageTransition.AutoAdvance("Stage1"));

        when(caseRepo.findByCaseId(caseId)).thenReturn(Optional.of(opened));
        CaseInstance resolved = caseService.resolveCase(caseId, resolution);

        when(caseRepo.findByCaseId(caseId)).thenReturn(Optional.of(resolved));

        assertThatThrownBy(() ->
                caseService.advanceStage(caseId, new StageTransition.AutoAdvance(nextStage))
        )
                .as("advanceStage on resolved case must throw IllegalStateException")
                .isInstanceOf(IllegalStateException.class)
                .hasMessageContaining("resolved");
    }

    // ── P23e: Resolved case rejects resolveCase ────────────────────────────

    /**
     * P23e — Once a case is Resolved-*, resolveCase must throw IllegalStateException.
     *
     * <p><b>Validates: Requirements D3.3, Case Type Conventions §1</b></p>
     */
    @Property(tries = 100)
    void resolvedCaseRejectsResolveCase(
            @ForAll("caseTypes") String caseType,
            @ForAll("operatorIds") String operatorId,
            @ForAll("resolutions") String resolution1,
            @ForAll("resolutions") String resolution2
    ) {
        CaseInstance created = caseService.createCase(caseType, objectMapper.createObjectNode(), operatorId);
        String caseId = created.getCaseId();

        when(caseRepo.findByCaseId(caseId)).thenReturn(Optional.of(created));
        CaseInstance opened = caseService.advanceStage(caseId, new StageTransition.AutoAdvance("Stage1"));

        when(caseRepo.findByCaseId(caseId)).thenReturn(Optional.of(opened));
        CaseInstance resolved = caseService.resolveCase(caseId, resolution1);

        when(caseRepo.findByCaseId(caseId)).thenReturn(Optional.of(resolved));

        assertThatThrownBy(() ->
                caseService.resolveCase(caseId, resolution2)
        )
                .as("resolveCase on already-resolved case must throw IllegalStateException")
                .isInstanceOf(IllegalStateException.class)
                .hasMessageContaining("resolved");
    }

    // ── P23f: Resolved case rejects updateCaseData ─────────────────────────

    /**
     * P23f — Once a case is Resolved-*, updateCaseData must throw IllegalStateException.
     *
     * <p><b>Validates: Requirements D3.3, Case Type Conventions §1</b></p>
     */
    @Property(tries = 100)
    void resolvedCaseRejectsUpdateCaseData(
            @ForAll("caseTypes") String caseType,
            @ForAll("operatorIds") String operatorId,
            @ForAll("resolutions") String resolution
    ) {
        CaseInstance created = caseService.createCase(caseType, objectMapper.createObjectNode(), operatorId);
        String caseId = created.getCaseId();

        when(caseRepo.findByCaseId(caseId)).thenReturn(Optional.of(created));
        CaseInstance opened = caseService.advanceStage(caseId, new StageTransition.AutoAdvance("Stage1"));

        when(caseRepo.findByCaseId(caseId)).thenReturn(Optional.of(opened));
        CaseInstance resolved = caseService.resolveCase(caseId, resolution);

        when(caseRepo.findByCaseId(caseId)).thenReturn(Optional.of(resolved));

        ObjectNode patchData = objectMapper.createObjectNode();
        patchData.put("key", "value");

        assertThatThrownBy(() ->
                caseService.updateCaseData(caseId, patchData)
        )
                .as("updateCaseData on resolved case must throw IllegalStateException")
                .isInstanceOf(IllegalStateException.class)
                .hasMessageContaining("resolved");
    }

    // ── Providers ──────────────────────────────────────────────────────────

    @Provide
    Arbitrary<String> caseTypes() {
        return Arbitraries.of(
                "Work-Loan-PersonalLoan", "Work-Claim-Insurance",
                "Work-Onboarding-Employee", "Work-Support-Ticket",
                "Work-Approval-Budget"
        );
    }

    @Provide
    Arbitrary<String> operatorIds() {
        return Arbitraries.strings().alpha().ofMinLength(3).ofMaxLength(15)
                .map(s -> "op-" + s);
    }

    @Provide
    Arbitrary<String> stageNames() {
        return Arbitraries.of(
                "Intake", "Review", "Approval", "Processing", "Verification", "Closing"
        );
    }

    @Provide
    Arbitrary<String> resolutions() {
        return Arbitraries.of(
                "Completed", "Rejected", "Withdrawn", "Cancelled", "Expired"
        );
    }
}
