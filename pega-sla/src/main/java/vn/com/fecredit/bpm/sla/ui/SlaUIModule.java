package vn.com.fecredit.bpm.sla.ui;

import vn.com.fecredit.bpm.core.ui.BpmUIModule;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.List;

@BpmUIModule
public class SlaUIModule implements UIModule {

    @Override public String moduleId()    { return "sla"; }
    @Override public String displayName() { return "SLA Designer"; }
    @Override public String icon()        { return "⏱"; }
    @Override public int order()          { return 6; }

    @Override
    public PortalType portalType() { return PortalType.STUDIO; }

    @Override
    public List<NavItem> navItems() {
        return List.of(
                new NavItem("SLA", "/studio/sla", "⏱")
        );
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(
                new RouteDefinition("/studio/sla/*", "SlaApp")
        );
    }
}
