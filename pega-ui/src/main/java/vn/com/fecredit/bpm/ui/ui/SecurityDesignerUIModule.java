package vn.com.fecredit.bpm.ui.ui;

import org.springframework.stereotype.Component;
import vn.com.fecredit.bpm.core.ui.BpmUIModule;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.List;

@Component
@BpmUIModule
public class SecurityDesignerUIModule implements UIModule {

    @Override public String moduleId()    { return "security-designer"; }
    @Override public String displayName() { return "Security Designer"; }
    @Override public String icon()        { return "🔐"; }
    @Override public int order()          { return 20; }
    @Override public String assetPath()   { return "/ui/modules/ui/"; }
    @Override public String entryPoint()  { return "ui-module.js"; }

    @Override
    public PortalType portalType() { return PortalType.STUDIO; }

    @Override
    public List<NavItem> navItems() {
        return List.of(new NavItem("Security Designer", "/studio/security-designer", "🔐"));
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(new RouteDefinition("/studio/security-designer/*", "SecurityDesignerApp"));
    }
}
