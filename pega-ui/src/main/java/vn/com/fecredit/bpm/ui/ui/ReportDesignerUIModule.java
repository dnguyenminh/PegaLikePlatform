package vn.com.fecredit.bpm.ui.ui;

import org.springframework.stereotype.Component;
import vn.com.fecredit.bpm.core.ui.BpmUIModule;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.List;

@Component
@BpmUIModule
public class ReportDesignerUIModule implements UIModule {

    @Override public String moduleId()    { return "report-designer"; }
    @Override public String displayName() { return "Report Designer"; }
    @Override public String icon()        { return "📈"; }
    @Override public int order()          { return 17; }
    @Override public String assetPath()   { return "/ui/modules/ui/"; }
    @Override public String entryPoint()  { return "ui-module.js"; }

    @Override
    public PortalType portalType() { return PortalType.STUDIO; }

    @Override
    public List<NavItem> navItems() {
        return List.of(new NavItem("Report Designer", "/studio/report-designer", "📈"));
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(new RouteDefinition("/studio/report-designer/*", "ReportDesignerApp"));
    }
}
