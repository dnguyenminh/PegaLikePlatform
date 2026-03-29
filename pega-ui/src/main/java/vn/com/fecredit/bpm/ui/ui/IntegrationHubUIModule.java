package vn.com.fecredit.bpm.ui.ui;

import org.springframework.stereotype.Component;
import vn.com.fecredit.bpm.core.ui.BpmUIModule;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.List;

@Component
@BpmUIModule
public class IntegrationHubUIModule implements UIModule {

    @Override public String moduleId()    { return "integration-hub"; }
    @Override public String displayName() { return "Integration Hub"; }
    @Override public String icon()        { return "🔌"; }
    @Override public int order()          { return 19; }
    @Override public String assetPath()   { return "/ui/modules/ui/"; }
    @Override public String entryPoint()  { return "ui-module.js"; }

    @Override
    public PortalType portalType() { return PortalType.STUDIO; }

    @Override
    public List<NavItem> navItems() {
        return List.of(new NavItem("Integration Hub", "/studio/integration-hub", "🔌"));
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(new RouteDefinition("/studio/integration-hub/*", "IntegrationHubApp"));
    }
}
