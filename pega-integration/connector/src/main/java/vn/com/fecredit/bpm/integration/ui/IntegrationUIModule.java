package vn.com.fecredit.bpm.integration.ui;

import vn.com.fecredit.bpm.core.ui.BpmUIModule;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.List;

@BpmUIModule
public class IntegrationUIModule implements UIModule {

    @Override public String moduleId()    { return "integration"; }
    @Override public String displayName() { return "Integration Hub"; }
    @Override public String icon()        { return "🔗"; }
    @Override public int order()          { return 5; }

    @Override
    public PortalType portalType() { return PortalType.STUDIO; }

    @Override
    public List<NavItem> navItems() {
        return List.of(
                new NavItem("Integration", "/studio/integration", "🔗")
        );
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(
                new RouteDefinition("/studio/integration/*", "IntegrationApp")
        );
    }
}
