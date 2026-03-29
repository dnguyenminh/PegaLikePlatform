package vn.com.fecredit.bpm.ui.ui;

import org.springframework.stereotype.Component;
import vn.com.fecredit.bpm.core.ui.BpmUIModule;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.List;

@Component
@BpmUIModule
public class PredictiveAnalyticsUIModule implements UIModule {

    @Override public String moduleId()    { return "predictive-analytics"; }
    @Override public String displayName() { return "Predictive Analytics"; }
    @Override public String icon()        { return "🔮"; }
    @Override public int order()          { return 23; }
    @Override public String assetPath()   { return "/ui/modules/ui/"; }
    @Override public String entryPoint()  { return "ui-module.js"; }

    @Override
    public PortalType portalType() { return PortalType.STUDIO; }

    @Override
    public List<NavItem> navItems() {
        return List.of(new NavItem("Predictive Analytics", "/studio/predictive-analytics", "🔮"));
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(new RouteDefinition("/studio/predictive-analytics/*", "PredictiveAnalyticsApp"));
    }
}
