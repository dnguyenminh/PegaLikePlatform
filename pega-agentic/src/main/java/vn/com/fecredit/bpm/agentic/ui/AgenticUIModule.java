package vn.com.fecredit.bpm.agentic.ui;

import vn.com.fecredit.bpm.core.ui.BpmUIModule;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.List;

@BpmUIModule
public class AgenticUIModule implements UIModule {

    @Override public String moduleId()    { return "agentic"; }
    @Override public String displayName() { return "Agentic AI"; }
    @Override public String icon()        { return "🤖"; }
    @Override public int order()          { return 11; }

    @Override
    public PortalType portalType() { return PortalType.STUDIO; }

    @Override
    public List<NavItem> navItems() {
        return List.of(
                new NavItem("Agentic AI", "/studio/agentic", "🤖")
        );
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(
                new RouteDefinition("/studio/agentic/*", "AgenticApp")
        );
    }
}
