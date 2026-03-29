package vn.com.fecredit.bpm.core.ui;

import com.fasterxml.jackson.annotation.JsonValue;
import java.util.List;

/**
 * Interface mà mỗi module implement để đăng ký UI vào shell.
 * pega-app scan tất cả Spring beans implement interface này
 * và tổng hợp thành UIManifest phục vụ cho React shell.
 */
public interface UIModule {

    /** ID duy nhất của module, dùng làm path prefix và asset folder name. Ví dụ: "case", "workflow" */
    String moduleId();

    /** Tên hiển thị trong UI. Ví dụ: "Case Management" */
    String displayName();

    /** Icon (emoji hoặc icon key). Ví dụ: "💼" */
    String icon();

    /** Thứ tự hiển thị trong sidebar (số nhỏ hơn = lên trên) */
    int order();

    /** Danh sách entries hiển thị trong sidebar navigation */
    List<NavItem> navItems();

    /** Danh sách route definitions của module */
    List<RouteDefinition> routes();

    /**
     * Portal mà module thuộc về. Default là OPERATOR để đảm bảo backward compatibility.
     */
    default PortalType portalType() {
        return PortalType.OPERATOR;
    }

    /**
     * Asset path prefix cho module JS chunks. Default: /ui/modules/{moduleId}/
     * Override khi nhiều UIModule beans chia sẻ cùng một frontend build (vd: pega-ui designers).
     */
    default String assetPath() {
        return "/ui/modules/" + moduleId() + "/";
    }

    /**
     * Entry point JS file name. Default: {moduleId}-module.js
     * Override khi nhiều UIModule beans chia sẻ cùng một frontend build.
     */
    default String entryPoint() {
        return moduleId() + "-module.js";
    }

    /**
     * Phân loại portal: STUDIO cho developer/BA, OPERATOR cho case worker/manager.
     * Serializes as string "STUDIO" or "OPERATOR" (not ordinal).
     */
    enum PortalType {
        STUDIO,
        OPERATOR;

        @JsonValue
        public String toJson() {
            return this.name();
        }
    }

    /**
     * Record đại diện cho một entry trong sidebar navigation.
     *
     * @param label  Nhãn hiển thị
     * @param path   URL path (ví dụ: "/cases")
     * @param icon   Icon (emoji hoặc icon key)
     */
    record NavItem(String label, String path, String icon) {}

    /**
     * Record đại diện cho một route definition.
     *
     * @param path          URL path pattern (ví dụ: "/cases/*")
     * @param componentName Tên React component export từ module chunk
     */
    record RouteDefinition(String path, String componentName) {}
}
