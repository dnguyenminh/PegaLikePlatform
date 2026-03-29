package vn.com.fecredit.bpm.reporting.ui;

import vn.com.fecredit.bpm.core.ui.BpmUIModule;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.List;

@BpmUIModule
public class AdvancedAnalyticsUIModule implements UIModule {

    @Override public String moduleId()    { return "advanced-analytics"; }
    @Override public String displayName() { return "Advanced Analytics"; }
    @Override public String icon()        { return "📊"; }
    @Override public int order()          { return 32; }

    @Override
    public PortalType portalType() { return PortalType.OPERATOR; }

    @Override
    public List<NavItem> navItems() {
        return List.of(
                new NavItem("Analytics", "/portal/advanced-analytics", "📊")
        );
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(
                new RouteDefinition("/portal/advanced-analytics/*", "AdvancedAnalyticsApp")
        );
    }
}
