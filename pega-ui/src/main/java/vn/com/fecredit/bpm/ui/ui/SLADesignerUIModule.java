package vn.com.fecredit.bpm.ui.ui;

import org.springframework.stereotype.Component;
import vn.com.fecredit.bpm.core.ui.BpmUIModule;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.List;

@Component
@BpmUIModule
public class SLADesignerUIModule implements UIModule {

    @Override public String moduleId()    { return "sla-designer"; }
    @Override public String displayName() { return "SLA Designer"; }
    @Override public String icon()        { return "⏱️"; }
    @Override public int order()          { return 16; }
    @Override public String assetPath()   { return "/ui/modules/ui/"; }
    @Override public String entryPoint()  { return "ui-module.js"; }

    @Override
    public PortalType portalType() { return PortalType.STUDIO; }

    @Override
    public List<NavItem> navItems() {
        return List.of(new NavItem("SLA Designer", "/studio/sla-designer", "⏱️"));
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(new RouteDefinition("/studio/sla-designer/*", "SLADesignerApp"));
    }
}
