package vn.com.fecredit.bpm.ui.ui;

import org.springframework.stereotype.Component;
import vn.com.fecredit.bpm.core.ui.BpmUIModule;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.List;

@Component
@BpmUIModule
public class GenAIBlueprintUIModule implements UIModule {

    @Override public String moduleId()    { return "gen-ai-blueprint"; }
    @Override public String displayName() { return "GenAI Blueprint"; }
    @Override public String icon()        { return "🤖"; }
    @Override public int order()          { return 22; }
    @Override public String assetPath()   { return "/ui/modules/ui/"; }
    @Override public String entryPoint()  { return "ui-module.js"; }

    @Override
    public PortalType portalType() { return PortalType.STUDIO; }

    @Override
    public List<NavItem> navItems() {
        return List.of(new NavItem("GenAI Blueprint", "/studio/gen-ai-blueprint", "🤖"));
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(new RouteDefinition("/studio/gen-ai-blueprint/*", "GenAIBlueprintApp"));
    }
}
