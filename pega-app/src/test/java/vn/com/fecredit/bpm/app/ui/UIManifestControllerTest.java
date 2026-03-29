package vn.com.fecredit.bpm.app.ui;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import vn.com.fecredit.bpm.core.ui.UIManifest;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.List;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@ExtendWith(MockitoExtension.class)
class UIManifestControllerTest {

    private MockMvc mockMvc;

    @Mock
    private UIModuleRegistry registry;

    @InjectMocks
    private UIManifestController controller;

    @BeforeEach
    void setUp() {
        mockMvc = MockMvcBuilders.standaloneSetup(controller).build();
    }

    @Test
    @DisplayName("GET /api/ui/manifest returns 200 with manifest JSON")
    void getManifest_returns200WithManifest() throws Exception {
        var navItem = new UIModule.NavItem("Cases", "/cases", "💼");
        var route = new UIModule.RouteDefinition("/cases/*", "CaseApp");
        var descriptor = new UIManifest.ModuleDescriptor(
                "case", "Case Management", "💼", 1,
                "/ui/modules/case/", "case-module.js",
                List.of(navItem), List.of(route), UIModule.PortalType.STUDIO
        );
        var manifest = new UIManifest(List.of(descriptor), List.of(navItem));

        when(registry.buildManifest()).thenReturn(manifest);

        mockMvc.perform(get("/api/ui/manifest"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.modules").isArray())
                .andExpect(jsonPath("$.modules[0].moduleId").value("case"))
                .andExpect(jsonPath("$.modules[0].displayName").value("Case Management"))
                .andExpect(jsonPath("$.modules[0].assetPath").value("/ui/modules/case/"))
                .andExpect(jsonPath("$.modules[0].entryPoint").value("case-module.js"))
                .andExpect(jsonPath("$.modules[0].portalType").value("STUDIO"))
                .andExpect(jsonPath("$.modules[0].navItems[0].label").value("Cases"))
                .andExpect(jsonPath("$.modules[0].routes[0].path").value("/cases/*"))
                .andExpect(jsonPath("$.allNavItems").isArray())
                .andExpect(jsonPath("$.allNavItems[0].label").value("Cases"));
    }

    @Test
    @DisplayName("GET /api/ui/manifest returns empty manifest when no modules")
    void getManifest_noModules_returnsEmptyManifest() throws Exception {
        when(registry.buildManifest()).thenReturn(new UIManifest(List.of(), List.of()));

        mockMvc.perform(get("/api/ui/manifest"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.modules").isEmpty())
                .andExpect(jsonPath("$.allNavItems").isEmpty());
    }
}
