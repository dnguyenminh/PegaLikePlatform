package vn.com.fecredit.bpm.devops.ui;

import vn.com.fecredit.bpm.core.ui.BpmUIModule;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.List;

@BpmUIModule
public class DevOpsUIModule implements UIModule {

    @Override public String moduleId()    { return "devops"; }
    @Override public String displayName() { return "DevOps"; }
    @Override public String icon()        { return "🚀"; }
    @Override public int order()          { return 12; }

    @Override
    public PortalType portalType() { return PortalType.STUDIO; }

    @Override
    public List<NavItem> navItems() {
        return List.of(
                new NavItem("DevOps", "/studio/devops", "🚀")
        );
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(
                new RouteDefinition("/studio/devops/*", "DevOpsApp")
        );
    }
}
