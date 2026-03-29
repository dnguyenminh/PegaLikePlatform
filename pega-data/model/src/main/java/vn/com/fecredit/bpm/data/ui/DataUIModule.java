package vn.com.fecredit.bpm.data.ui;

import vn.com.fecredit.bpm.core.ui.BpmUIModule;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.List;

@BpmUIModule
public class DataUIModule implements UIModule {

    @Override public String moduleId()    { return "data"; }
    @Override public String displayName() { return "Data Model"; }
    @Override public String icon()        { return "📦"; }
    @Override public int order()          { return 4; }

    @Override
    public PortalType portalType() { return PortalType.STUDIO; }

    @Override
    public List<NavItem> navItems() {
        return List.of(
                new NavItem("Data", "/studio/data", "📦")
        );
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(
                new RouteDefinition("/studio/data/*", "DataApp")
        );
    }
}
