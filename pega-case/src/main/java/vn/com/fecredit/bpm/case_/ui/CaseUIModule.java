package vn.com.fecredit.bpm.case_.ui;

import vn.com.fecredit.bpm.core.ui.BpmUIModule;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.List;

@BpmUIModule
public class CaseUIModule implements UIModule {

    @Override public String moduleId()    { return "case"; }
    @Override public String displayName() { return "Case Management"; }
    @Override public String icon()        { return "💼"; }
    @Override public int order()          { return 1; }

    @Override
    public PortalType portalType() { return PortalType.STUDIO; }

    @Override
    public List<NavItem> navItems() {
        return List.of(
                new NavItem("Case Types", "/studio/cases", "💼")
        );
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(
                new RouteDefinition("/studio/cases/*", "CaseApp")
        );
    }
}
