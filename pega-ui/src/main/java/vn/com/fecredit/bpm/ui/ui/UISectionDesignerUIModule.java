package vn.com.fecredit.bpm.ui.ui;

import org.springframework.stereotype.Component;
import vn.com.fecredit.bpm.core.ui.BpmUIModule;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.List;

@Component
@BpmUIModule
public class UISectionDesignerUIModule implements UIModule {

    @Override public String moduleId()    { return "ui-section-designer"; }
    @Override public String displayName() { return "UI Section Designer"; }
    @Override public String icon()        { return "🎨"; }
    @Override public int order()          { return 14; }
    @Override public String assetPath()   { return "/ui/modules/ui/"; }
    @Override public String entryPoint()  { return "ui-module.js"; }

    @Override
    public PortalType portalType() { return PortalType.STUDIO; }

    @Override
    public List<NavItem> navItems() {
        return List.of(new NavItem("UI Section Designer", "/studio/ui-section-designer", "🎨"));
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(new RouteDefinition("/studio/ui-section-designer/*", "UISectionDesignerApp"));
    }
}
