package vn.com.fecredit.bpm.sla.ui;

import vn.com.fecredit.bpm.core.ui.BpmUIModule;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.List;

@BpmUIModule
public class SLADashboardUIModule implements UIModule {

    @Override public String moduleId()    { return "sla-dashboard"; }
    @Override public String displayName() { return "SLA Dashboard"; }
    @Override public String icon()        { return "📉"; }
    @Override public int order()          { return 31; }

    @Override
    public PortalType portalType() { return PortalType.OPERATOR; }

    @Override
    public List<NavItem> navItems() {
        return List.of(
                new NavItem("SLA Dashboard", "/portal/sla-dashboard", "📉")
        );
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(
                new RouteDefinition("/portal/sla-dashboard/*", "SLADashboardApp")
        );
    }
}
