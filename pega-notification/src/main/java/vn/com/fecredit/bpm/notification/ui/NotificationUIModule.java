package vn.com.fecredit.bpm.notification.ui;

import vn.com.fecredit.bpm.core.ui.BpmUIModule;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.List;

@BpmUIModule
public class NotificationUIModule implements UIModule {

    @Override public String moduleId()    { return "notification"; }
    @Override public String displayName() { return "Notifications"; }
    @Override public String icon()        { return "🔔"; }
    @Override public int order()          { return 9; }

    @Override
    public PortalType portalType() { return PortalType.STUDIO; }

    @Override
    public List<NavItem> navItems() {
        return List.of(
                new NavItem("Notifications", "/studio/notifications", "🔔")
        );
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(
                new RouteDefinition("/studio/notifications/*", "NotificationApp")
        );
    }
}
