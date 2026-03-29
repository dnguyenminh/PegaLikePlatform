package vn.com.fecredit.bpm.core.ui;

import java.util.List;

/**
 * Manifest tổng hợp từ tất cả UIModule beans.
 * Được serve tại GET /api/ui/manifest cho React shell.
 */
public record UIManifest(
        List<ModuleDescriptor> modules,
        List<UIModule.NavItem> allNavItems
) {

    /**
     * Descriptor của một module trong manifest.
     *
     * @param moduleId    ID duy nhất
     * @param displayName Tên hiển thị
     * @param icon        Icon
     * @param order       Thứ tự sidebar
     * @param assetPath   URL path đến assets của module (ví dụ: "/ui/modules/case/")
     * @param entryPoint  Tên file JS entry (ví dụ: "case-module.js")
     * @param navItems    Sidebar entries của module
     * @param routes      Route definitions của module
     * @param portalType  Portal mà module thuộc về (STUDIO hoặc OPERATOR)
     */
    public record ModuleDescriptor(
            String moduleId,
            String displayName,
            String icon,
            int order,
            String assetPath,
            String entryPoint,
            List<UIModule.NavItem> navItems,
            List<UIModule.RouteDefinition> routes,
            UIModule.PortalType portalType
    ) {}
}
