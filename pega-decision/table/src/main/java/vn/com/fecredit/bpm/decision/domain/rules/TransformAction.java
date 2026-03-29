package vn.com.fecredit.bpm.decision.domain.rules;

import java.util.List;

/**
 * Sealed interface đại diện cho các hành động trong Data Transform.
 * Tương đương với các action types trong Pega's pyDataTransform.
 * Java 21: Sealed interface + Records cho type-safe action modeling.
 */
public sealed interface TransformAction permits
        TransformAction.SetAction,
        TransformAction.AppendAction,
        TransformAction.RemoveAction,
        TransformAction.ApplyDataTransformAction,
        TransformAction.UpdatePageAction,
        TransformAction.ForEachAction,
        TransformAction.ConditionalAction {

    /**
     * Set — gán giá trị cho property đích.
     * Ví dụ: .Amount = .RequestedAmount hoặc .Status = "Approved"
     *
     * @param target      property đích (e.g. ".Amount")
     * @param source      property nguồn (nullable nếu dùng staticValue)
     * @param staticValue giá trị tĩnh (nullable nếu dùng source)
     * @param relation    quan hệ: "equal", "append", "subtract", "multiply", "divide"
     */
    record SetAction(
            String target,
            String source,
            String staticValue,
            String relation
    ) implements TransformAction {}

    /**
     * Append — thêm phần tử vào Page List.
     * Ví dụ: .History() += .CurrentEntry
     *
     * @param target property đích là Page List (e.g. ".History()")
     * @param source property nguồn cần append
     */
    record AppendAction(
            String target,
            String source
    ) implements TransformAction {}

    /**
     * Remove — xóa property hoặc phần tử khỏi Page List.
     *
     * @param target property cần xóa (e.g. ".TempData")
     */
    record RemoveAction(
            String target
    ) implements TransformAction {}

    /**
     * ApplyDataTransform — gọi một Data Transform khác (nested).
     * Tương đương với "Apply-DataTransform" action trong Pega.
     *
     * @param dataTransformName tên Data Transform cần gọi
     * @param targetPage        page đích để áp dụng (nullable = primary page)
     * @param sourcePage        page nguồn (nullable)
     */
    record ApplyDataTransformAction(
            String dataTransformName,
            String targetPage,
            String sourcePage
    ) implements TransformAction {}

    /**
     * UpdatePage — cập nhật toàn bộ một embedded page.
     *
     * @param target   property đích là embedded page
     * @param pageData map dữ liệu mới cho page
     */
    record UpdatePageAction(
            String target,
            java.util.Map<String, Object> pageData
    ) implements TransformAction {}

    /**
     * ForEach — lặp qua từng phần tử trong Page List và áp dụng actions.
     * Tương đương với "For-Each-Page" action trong Pega.
     *
     * @param target  property là Page List (e.g. ".Items()")
     * @param actions danh sách actions áp dụng cho mỗi phần tử
     */
    record ForEachAction(
            String target,
            List<TransformAction> actions
    ) implements TransformAction {}

    /**
     * Conditional — thực thi actions theo điều kiện (When/Else).
     * Tương đương với "When" action trong Pega.
     *
     * @param condition   biểu thức điều kiện (e.g. ".Amount > 10000")
     * @param thenActions actions thực thi khi điều kiện đúng
     * @param elseActions actions thực thi khi điều kiện sai (nullable)
     */
    record ConditionalAction(
            String condition,
            List<TransformAction> thenActions,
            List<TransformAction> elseActions
    ) implements TransformAction {}
}
