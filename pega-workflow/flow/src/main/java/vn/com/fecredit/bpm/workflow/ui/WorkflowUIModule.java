package vn.com.fecredit.bpm.workflow.ui;

import vn.com.fecredit.bpm.core.ui.BpmUIModule;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.List;

@BpmUIModule
public class WorkflowUIModule implements UIModule {

    @Override public String moduleId()    { return "workflow"; }
    @Override public String displayName() { return "Workflow Designer"; }
    @Override public String icon()        { return "🔀"; }
    @Override public int order()          { return 2; }

    @Override
    public PortalType portalType() { return PortalType.STUDIO; }

    @Override
    public List<NavItem> navItems() {
        return List.of(
                new NavItem("Flows", "/studio/flows", "🔀")
        );
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(
                new RouteDefinition("/studio/flows/*", "WorkflowApp")
        );
    }
}
