package com.antigravity.pega.engine;

import java.util.function.Predicate;

/**
 * Sealed interface mô tả cách một Case chuyển từ stage này sang stage khác.
 * Mirrors Pega's Stage transition types.
 *
 * <ul>
 *   <li>{@link AutoAdvance}      — tự động chuyển khi tất cả steps hoàn thành</li>
 *   <li>{@link ManualAdvance}    — chờ Operator bấm nút xác nhận</li>
 *   <li>{@link ConditionalAdvance} — chuyển khi điều kiện WhenRule trả về true</li>
 * </ul>
 */
public sealed interface StageTransition
        permits StageTransition.AutoAdvance,
                StageTransition.ManualAdvance,
                StageTransition.ConditionalAdvance {

    String fromStage();
    String toStage();

    /**
     * Tự động chuyển stage khi tất cả assignments trong stage hiện tại đã Completed.
     */
    record AutoAdvance(String fromStage, String toStage) implements StageTransition {}

    /**
     * Chờ Operator gọi advanceCase() để chuyển stage.
     * operatorId: người được phép thực hiện transition.
     */
    record ManualAdvance(String fromStage, String toStage, String operatorId) implements StageTransition {}

    /**
     * Chuyển stage khi condition.test(caseDataJson) == true.
     * conditionName: tên WhenRule để trace/audit.
     */
    record ConditionalAdvance(
            String fromStage,
            String toStage,
            String conditionName,
            Predicate<String> condition
    ) implements StageTransition {

        /**
         * Evaluate điều kiện với caseDataJson.
         */
        public boolean evaluate(String caseDataJson) {
            return condition.test(caseDataJson);
        }
    }
}
