package vn.com.fecredit.bpm.security.ui;

import vn.com.fecredit.bpm.core.ui.BpmUIModule;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.List;

@BpmUIModule
public class SecurityUIModule implements UIModule {

    @Override public String moduleId()    { return "security"; }
    @Override public String displayName() { return "Security Designer"; }
    @Override public String icon()        { return "🔒"; }
    @Override public int order()          { return 7; }

    @Override
    public PortalType portalType() { return PortalType.STUDIO; }

    @Override
    public List<NavItem> navItems() {
        return List.of(
                new NavItem("Security", "/studio/security", "🔒")
        );
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(
                new RouteDefinition("/studio/security/*", "SecurityApp")
        );
    }
}
