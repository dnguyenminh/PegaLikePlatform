package vn.com.fecredit.bpm.case_.ui;

import vn.com.fecredit.bpm.core.ui.BpmUIModule;
import vn.com.fecredit.bpm.core.ui.UIModule;

import java.util.List;

/**
 * Operator Portal module — Worklist, My Cases, Case Worker UI.
 * Shares the same frontend build as CaseUIModule but routes to operator paths.
 */
@BpmUIModule
public class CaseWorkerUIModule implements UIModule {

    @Override public String moduleId()    { return "case-worker"; }
    @Override public String displayName() { return "My Work"; }
    @Override public String icon()        { return "📋"; }
    @Override public int order()          { return 1; }

    @Override
    public PortalType portalType() { return PortalType.OPERATOR; }

    @Override
    public String assetPath() { return "/ui/modules/case/"; }

    @Override
    public String entryPoint() { return "case-module.js"; }

    @Override
    public List<NavItem> navItems() {
        return List.of(
                new NavItem("My Worklist", "/portal/worklist", "📋"),
                new NavItem("My Cases", "/portal/cases", "📁")
        );
    }

    @Override
    public List<RouteDefinition> routes() {
        return List.of(
                new RouteDefinition("/portal/worklist/*", "CaseApp"),
                new RouteDefinition("/portal/cases/*", "CaseApp")
        );
    }
}
