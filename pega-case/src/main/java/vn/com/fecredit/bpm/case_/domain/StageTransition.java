package vn.com.fecredit.bpm.case_.domain;

/**
 * Stage Transition — Java 21 Sealed Interface.
 * Defines how a Case advances from one stage to the next.
 *
 * <ul>
 *   <li>{@link AutoAdvance} — automatic when all steps complete</li>
 *   <li>{@link ManualAdvance} — requires operator with specific role</li>
 *   <li>{@link ConditionalAdvance} — advances when whenExpression evaluates true</li>
 * </ul>
 */
public sealed interface StageTransition
        permits StageTransition.AutoAdvance,
                StageTransition.ManualAdvance,
                StageTransition.ConditionalAdvance {

    String nextStage();

    record AutoAdvance(String nextStage) implements StageTransition {}

    record ManualAdvance(String nextStage, String requiredRole) implements StageTransition {}

    record ConditionalAdvance(String nextStage, String whenExpression) implements StageTransition {}
}
