package vn.com.fecredit.bpm.app.e2e.stepdefinitions;

import vn.com.fecredit.bpm.app.e2e.tasks.ReportingTasks;
import vn.com.fecredit.bpm.app.e2e.tasks.SLATasks;
import vn.com.fecredit.bpm.app.e2e.tasks.UITasks;
import io.cucumber.java.en.When;
import static net.serenitybdd.screenplay.actors.OnStage.theActorCalled;

public class UISLAReportingStepDefinitions {

    // UI Steps (10)
    @When("{string} gets all UI sections")
    public void gets_all_ui_sections(String actorName) {
        theActorCalled(actorName).attemptsTo(UITasks.getUISections());
    }

    @When("{string} creates a UI section:")
    public void create_ui_section(String actorName, String json) {
        theActorCalled(actorName).attemptsTo(UITasks.createUISection(json));
    }

    @When("{string} creates a UI section using prepared context")
    public void create_ui_section_prepared(String actorName) {
        String contextJson = theActorCalled(actorName).recall("evaluationContext");
        theActorCalled(actorName).attemptsTo(UITasks.createUISection(contextJson));
    }
    
    @When("{string} gets UI section {string}")
    public void get_ui_section(String actorName, String name) {
        theActorCalled(actorName).attemptsTo(UITasks.getUISection(name));
    }
    
    @When("{string} creates UI portal {string}")
    public void create_portal(String actorName, String name) {
        theActorCalled(actorName).attemptsTo(UITasks.createPortal(name));
    }

    @When("{string} gets UI portal {string}")
    public void gets_ui_portal(String actorName, String portalName) {
        theActorCalled(actorName).attemptsTo(UITasks.getUIPortal(portalName));
    }

    @When("{string} gets harnesses of type {string}")
    public void get_harnesses(String actorName, String type) {
        theActorCalled(actorName).attemptsTo(UITasks.getHarnesses(type));
    }

    @When("{string} gets render spec for class {string} and harness {string}")
    public void get_render_spec(String actorName, String className, String harness) {
        theActorCalled(actorName).attemptsTo(UITasks.getRenderSpec(className, harness));
    }
    
    @When("{string} gets all UI menus")
    public void get_menus(String actorName) {
        theActorCalled(actorName).attemptsTo(UITasks.getUIModules());
    }
    
    @When("{string} gets UI metadata for {string}")
    public void get_metadata(String actorName, String className) {
        theActorCalled(actorName).attemptsTo(UITasks.getUIMetadata(className));
    }
    
    @When("{string} deletes UI section {string}")
    public void delete_ui_section(String actorName, String name) {
        theActorCalled(actorName).attemptsTo(UITasks.deleteUISection(name));
    }

    // SLA Steps (7)
    @When("{string} creates an SLA:")
    public void create_sla(String actorName, String json) {
        theActorCalled(actorName).attemptsTo(SLATasks.createSLA(json));
    }

    @When("{string} creates an SLA using prepared context")
    public void create_sla_prepared(String actorName) {
        String contextJson = theActorCalled(actorName).recall("evaluationContext");
        theActorCalled(actorName).attemptsTo(SLATasks.createSLA(contextJson));
    }

    @When("{string} lists all SLAs")
    public void list_sla(String actorName) {
        theActorCalled(actorName).attemptsTo(SLATasks.listSLAs());
    }

    @When("{string} calculates milestones for SLA {int} with start time {string}")
    public void calc_milestones(String actorName, Integer id, String start) {
        theActorCalled(actorName).attemptsTo(SLATasks.calculateMilestones(id.longValue(), start));
    }

    @When("{string} checks status for SLA {int} with start {string} and current {string}")
    public void check_sla(String actorName, Integer id, String start, String current) {
        theActorCalled(actorName).attemptsTo(SLATasks.checkSLAStatus(id.longValue(), start, current));
    }
    
    @When("{string} updates SLA {int} with goal {int} and deadline {int}")
    public void update_sla(String actorName, Integer id, Integer goal, Integer deadline) {
        theActorCalled(actorName).attemptsTo(SLATasks.updateSLA(id.longValue(), goal, deadline));
    }
    
    @When("{string} lists overdue items for SLA {int}")
    public void list_overdue(String actorName, Integer id) {
        theActorCalled(actorName).attemptsTo(SLATasks.listOverdueItems(id.longValue()));
    }
    
    @When("{string} deletes SLA {int}")
    public void delete_sla(String actorName, Integer id) {
        theActorCalled(actorName).attemptsTo(SLATasks.deleteSLA(id.longValue()));
    }

    // Reporting Steps (10)
    @When("{string} gets SLA metrics from dashboard")
    public void get_sla_metrics(String actorName) {
        theActorCalled(actorName).attemptsTo(ReportingTasks.getSLAMetrics());
    }
    
    @When("{string} gets dashboard statistics")
    public void gets_dashboard_statistics(String actorName) {
        theActorCalled(actorName).attemptsTo(ReportingTasks.getDashboardStats());
    }

    @When("{string} gets recent activity")
    public void gets_recent_activity(String actorName) {
        theActorCalled(actorName).attemptsTo(ReportingTasks.getRecentActivity());
    }

    @When("{string} gets all reports")
    public void gets_all_reports(String actorName) {
        theActorCalled(actorName).attemptsTo(ReportingTasks.getAllReports());
    }

    @When("{string} lists all reports")
    public void list_reports(String actorName) {
        theActorCalled(actorName).attemptsTo(ReportingTasks.listReports());
    }

    @When("{string} creates a report:")
    public void create_report(String actorName, String json) {
        theActorCalled(actorName).attemptsTo(ReportingTasks.createReport(json));
    }

    @When("{string} creates a report using prepared context")
    public void create_report_prepared(String actorName) {
        String contextJson = theActorCalled(actorName).recall("evaluationContext");
        theActorCalled(actorName).attemptsTo(ReportingTasks.createReport(contextJson));
    }

    @When("{string} runs report {int}")
    public void run_report(String actorName, Integer id) {
        theActorCalled(actorName).attemptsTo(ReportingTasks.runReport(id.longValue()));
    }
    
    @When("{string} exports report {int} to {string}")
    public void export_report(String actorName, Integer id, String format) {
        theActorCalled(actorName).attemptsTo(ReportingTasks.exportReport(id.longValue(), format));
    }
    
    @When("{string} gets definition for report {int}")
    public void get_report_def(String actorName, Integer id) {
        theActorCalled(actorName).attemptsTo(ReportingTasks.getReportDefinition(id.longValue()));
    }
    
    @When("{string} updates report {int} with filter {string}")
    public void update_report_filter(String actorName, Integer id, String filter) {
        theActorCalled(actorName).attemptsTo(ReportingTasks.updateReportFilter(id.longValue(), filter));
    }
    
    @When("{string} deletes report {int}")
    public void delete_report(String actorName, Integer id) {
        theActorCalled(actorName).attemptsTo(ReportingTasks.deleteReport(id.longValue()));
    }
}
