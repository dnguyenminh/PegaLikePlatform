package vn.com.fecredit.bpm.sla.domain.sla;

/**
 * SLAAction — sealed interface định nghĩa các hành động khi SLA milestone được kích hoạt.
 * Sử dụng Java 21 sealed interface + records để đảm bảo type-safety.
 *
 * <ul>
 *   <li>{@link NotifyAction} — gửi thông báo qua channel chỉ định</li>
 *   <li>{@link EscalateAction} — leo thang đến người phụ trách cấp cao hơn</li>
 *   <li>{@link RerouteAction} — chuyển assignment sang workbasket khác</li>
 *   <li>{@link AutoResolveAction} — tự động giải quyết case</li>
 * </ul>
 */
public sealed interface SLAAction
        permits SLAAction.NotifyAction, SLAAction.EscalateAction,
                SLAAction.RerouteAction, SLAAction.AutoResolveAction {

    /**
     * Gửi thông báo qua channel chỉ định (EMAIL, SMS, IN_APP, PUSH).
     *
     * @param channel      kênh gửi thông báo
     * @param templateName tên template thông báo
     * @param recipientId  ID người nhận
     */
    record NotifyAction(String channel, String templateName, String recipientId)
            implements SLAAction {}

    /**
     * Leo thang assignment đến người phụ trách cấp cao hơn.
     *
     * @param escalateTo ID của người nhận escalation (manager/supervisor)
     * @param reason     lý do leo thang
     */
    record EscalateAction(String escalateTo, String reason)
            implements SLAAction {}

    /**
     * Chuyển assignment sang workbasket khác với chiến lược routing mới.
     *
     * @param targetWorkbasket workbasket đích
     * @param routingStrategy  chiến lược routing mới
     */
    record RerouteAction(String targetWorkbasket, String routingStrategy)
            implements SLAAction {}

    /**
     * Tự động giải quyết case khi SLA bị vi phạm nghiêm trọng.
     *
     * @param resolution kết quả giải quyết
     * @param comment    ghi chú giải thích
     */
    record AutoResolveAction(String resolution, String comment)
            implements SLAAction {}
}
