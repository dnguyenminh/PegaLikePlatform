package vn.com.fecredit.bpm.app.ui;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import vn.com.fecredit.bpm.core.ui.UIManifest;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.Collections;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

class UIModuleRegistryTest {

    @Test
    @DisplayName("buildManifest with empty module list returns empty manifest")
    void buildManifest_emptyModules_returnsEmptyManifest() {
        var registry = new UIModuleRegistry(Collections.emptyList());

        UIManifest manifest = registry.buildManifest();

        assertThat(manifest.modules()).isEmpty();
        assertThat(manifest.allNavItems()).isEmpty();
    }

    @Test
    @DisplayName("buildManifest sorts modules by order ascending")
    void buildManifest_sortsModulesByOrder() {
        var moduleA = stubModule("workflow", "Workflow", "🔄", 2, UIModule.PortalType.STUDIO);
        var moduleB = stubModule("case", "Case Management", "💼", 1, UIModule.PortalType.STUDIO);
        var moduleC = stubModule("decision", "Decision", "⚖️", 3, UIModule.PortalType.STUDIO);

        var registry = new UIModuleRegistry(List.of(moduleA, moduleB, moduleC));
        UIManifest manifest = registry.buildManifest();

        assertThat(manifest.modules())
                .extracting(UIManifest.ModuleDescriptor::moduleId)
                .containsExactly("case", "workflow", "decision");
    }

    @Test
    @DisplayName("buildManifest generates correct assetPath and entryPoint")
    void buildManifest_generatesCorrectAssetPathAndEntryPoint() {
        var module = stubModule("case", "Case Management", "💼", 1, UIModule.PortalType.STUDIO);

        var registry = new UIModuleRegistry(List.of(module));
        UIManifest manifest = registry.buildManifest();

        var descriptor = manifest.modules().getFirst();
        assertThat(descriptor.assetPath()).isEqualTo("/ui/modules/case/");
        assertThat(descriptor.entryPoint()).isEqualTo("case-module.js");
    }

    @Test
    @DisplayName("buildManifest aggregates all navItems from all modules")
    void buildManifest_aggregatesAllNavItems() {
        var nav1 = new UIModule.NavItem("Cases", "/cases", "💼");
        var nav2 = new UIModule.NavItem("Flows", "/flows", "🔄");
        var moduleA = stubModule("case", "Case", "💼", 1, UIModule.PortalType.STUDIO, List.of(nav1), List.of());
        var moduleB = stubModule("workflow", "Workflow", "🔄", 2, UIModule.PortalType.STUDIO, List.of(nav2), List.of());

        var registry = new UIModuleRegistry(List.of(moduleA, moduleB));
        UIManifest manifest = registry.buildManifest();

        assertThat(manifest.allNavItems()).hasSize(2);
        assertThat(manifest.allNavItems()).extracting(UIModule.NavItem::label)
                .containsExactly("Cases", "Flows");
    }

    @Test
    @DisplayName("buildManifest preserves portalType from each module")
    void buildManifest_preservesPortalType() {
        var studioModule = stubModule("case", "Case", "💼", 1, UIModule.PortalType.STUDIO);
        var operatorModule = stubModule("dashboard", "Dashboard", "📊", 2, UIModule.PortalType.OPERATOR);

        var registry = new UIModuleRegistry(List.of(studioModule, operatorModule));
        UIManifest manifest = registry.buildManifest();

        assertThat(manifest.modules()).extracting(UIManifest.ModuleDescriptor::portalType)
                .containsExactly(UIModule.PortalType.STUDIO, UIModule.PortalType.OPERATOR);
    }

    @Test
    @DisplayName("getModules returns sorted immutable list")
    void getModules_returnsSortedList() {
        var moduleA = stubModule("workflow", "Workflow", "🔄", 2, UIModule.PortalType.STUDIO);
        var moduleB = stubModule("case", "Case", "💼", 1, UIModule.PortalType.STUDIO);

        var registry = new UIModuleRegistry(List.of(moduleA, moduleB));

        assertThat(registry.getModules())
                .extracting(UIModule::moduleId)
                .containsExactly("case", "workflow");
    }

    @Test
    @DisplayName("buildManifest includes routes in module descriptors")
    void buildManifest_includesRoutes() {
        var route = new UIModule.RouteDefinition("/cases/*", "CaseApp");
        var module = stubModule("case", "Case", "💼", 1, UIModule.PortalType.STUDIO, List.of(), List.of(route));

        var registry = new UIModuleRegistry(List.of(module));
        UIManifest manifest = registry.buildManifest();

        assertThat(manifest.modules().getFirst().routes()).hasSize(1);
        assertThat(manifest.modules().getFirst().routes().getFirst().path()).isEqualTo("/cases/*");
    }

    // --- Helpers ---

    private UIModule stubModule(String id, String name, String icon, int order, UIModule.PortalType portal) {
        return stubModule(id, name, icon, order, portal, List.of(), List.of());
    }

    private UIModule stubModule(String id, String name, String icon, int order,
                                UIModule.PortalType portal,
                                List<UIModule.NavItem> navItems,
                                List<UIModule.RouteDefinition> routes) {
        return new UIModule() {
            @Override public String moduleId() { return id; }
            @Override public String displayName() { return name; }
            @Override public String icon() { return icon; }
            @Override public int order() { return order; }
            @Override public List<NavItem> navItems() { return navItems; }
            @Override public List<RouteDefinition> routes() { return routes; }
            @Override public PortalType portalType() { return portal; }
        };
    }
}
