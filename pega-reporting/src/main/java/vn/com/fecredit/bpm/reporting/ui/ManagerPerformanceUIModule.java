package vn.com.fecredit.bpm.reporting.ui;

import vn.com.fecredit.bpm.core.ui.BpmUIModule;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.List;

@BpmUIModule
public class ManagerPerformanceUIModule implements UIModule {

    @Override public String moduleId()    { return "manager-performance"; }
    @Override public String displayName() { return "Manager Performance"; }
    @Override public String icon()        { return "👔"; }
    @Override public int order()          { return 30; }

    @Override
    public PortalType portalType() { return PortalType.OPERATOR; }

    @Override
    public List<NavItem> navItems() {
        return List.of(
                new NavItem("Manager Hub", "/portal/manager-performance", "👔")
        );
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(
                new RouteDefinition("/portal/manager-performance/*", "ManagerPerformanceApp")
        );
    }
}
