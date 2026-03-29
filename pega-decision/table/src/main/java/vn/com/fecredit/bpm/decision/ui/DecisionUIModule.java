package vn.com.fecredit.bpm.decision.ui;

import vn.com.fecredit.bpm.core.ui.BpmUIModule;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.List;

@BpmUIModule
public class DecisionUIModule implements UIModule {

    @Override public String moduleId()    { return "decision"; }
    @Override public String displayName() { return "Rules Studio"; }
    @Override public String icon()        { return "⚖️"; }
    @Override public int order()          { return 3; }

    @Override
    public PortalType portalType() { return PortalType.STUDIO; }

    @Override
    public List<NavItem> navItems() {
        return List.of(
                new NavItem("Decision Tables", "/studio/decisions/tables", "📊"),
                new NavItem("Decision Trees",  "/studio/decisions/trees",  "🌳"),
                new NavItem("When Rules",      "/studio/decisions/when",   "❓")
        );
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(
                new RouteDefinition("/studio/decisions/*", "DecisionApp")
        );
    }
}
