package vn.com.fecredit.bpm.case_.domain;

import java.util.List;

/**
 * Stage Definition record (§9, GAP-003, GAP-004).
 * Defines a stage within a Case Type with entrance criteria,
 * skip conditions, and alternate path return.
 *
 * @param name              stage name
 * @param stageType         type of stage (CREATE, PRIMARY, ALTERNATE, RESOLUTION)
 * @param order             display/execution order
 * @param entranceCriteria  when-expression evaluated before entering stage
 * @param skipCondition     when-expression; if true, stage is skipped
 * @param returnToStage     for ALTERNATE stages: stage name to return to
 * @param processes         list of process names within this stage
 * @param transition        how to advance to next stage
 */
public record StageDefinition(
        String name,
        StageType stageType,
        int order,
        String entranceCriteria,
        String skipCondition,
        String returnToStage,
        List<String> processes,
        StageTransition transition
) {
    /**
     * Check if this stage should be skipped based on the skip condition.
     * Actual expression evaluation is delegated to the decision engine.
     */
    public boolean hasSkipCondition() {
        return skipCondition != null && !skipCondition.isBlank();
    }

    /**
     * Check if this stage has entrance criteria.
     */
    public boolean hasEntranceCriteria() {
        return entranceCriteria != null && !entranceCriteria.isBlank();
    }

    /**
     * For ALTERNATE stages: check if return-to-stage is configured.
     */
    public boolean hasReturnToStage() {
        return stageType == StageType.ALTERNATE
                && returnToStage != null && !returnToStage.isBlank();
    }
}
