package vn.com.fecredit.bpm.reporting.ui;

import vn.com.fecredit.bpm.core.ui.BpmUIModule;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.List;

@BpmUIModule
public class ReportingUIModule implements UIModule {

    @Override public String moduleId()    { return "reporting"; }
    @Override public String displayName() { return "Report Designer"; }
    @Override public String icon()        { return "📊"; }
    @Override public int order()          { return 8; }

    @Override
    public PortalType portalType() { return PortalType.STUDIO; }

    @Override
    public List<NavItem> navItems() {
        return List.of(
                new NavItem("Reports", "/studio/reports", "📊")
        );
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(
                new RouteDefinition("/studio/reports/*", "ReportingApp")
        );
    }
}
