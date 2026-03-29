package vn.com.fecredit.bpm.app.e2e.stepdefinitions;

import vn.com.fecredit.bpm.app.e2e.tasks.CaseManagementTasks;
import io.cucumber.java.en.When;
import static net.serenitybdd.screenplay.actors.OnStage.theActorCalled;

public class CaseStepDefinitions {

    @When("{string} creates a case type:")
    public void create_case_type(String actorName, String json) {
        theActorCalled(actorName).attemptsTo(CaseManagementTasks.createCaseType(json));
    }

    @When("{string} creates a case type using prepared context")
    public void create_case_type_prepared(String actorName) {
        String contextJson = theActorCalled(actorName).recall("evaluationContext");
        theActorCalled(actorName).attemptsTo(CaseManagementTasks.createCaseType(contextJson));
    }

    @When("{string} gets all case types")
    public void get_case_types(String actorName) {
        theActorCalled(actorName).attemptsTo(CaseManagementTasks.getCaseTypes());
    }

    @When("{string} gets all open cases")
    public void get_open_cases(String actorName) {
        theActorCalled(actorName).attemptsTo(CaseManagementTasks.getAllCases());
    }

    @When("{string} creates a case instance for type {int} with operator {string}")
    public void create_case_instance(String actorName, Integer typeId, String operator) {
        theActorCalled(actorName).attemptsTo(CaseManagementTasks.createCaseInstance(typeId.longValue(), operator, "{}"));
    }

    @When("{string} gets history for case {string}")
    public void get_history(String actorName, String caseId) {
        theActorCalled(actorName).attemptsTo(CaseManagementTasks.getCaseHistory(caseId));
    }

    @When("{string} advances case {string} to {string} as {string}")
    public void advance_case(String actorName, String caseId, String stage, String operator) {
        theActorCalled(actorName).attemptsTo(CaseManagementTasks.advanceCase(caseId, stage, operator));
    }

    @When("{string} resolves case {string} as {string} as {string}")
    public void resolve_case(String actorName, String caseId, String resolution, String operator) {
        theActorCalled(actorName).attemptsTo(CaseManagementTasks.resolveCase(caseId, resolution, operator));
    }

    @When("{string} escalates case {string} to {string} with reason {string} and urgency {int} as {string}")
    public void escalate_case(String actorName, String caseId, String to, String reason, Integer urgency, String operator) {
        theActorCalled(actorName).attemptsTo(CaseManagementTasks.escalateCase(caseId, to, reason, urgency, operator));
    }

    @When("{string} gets worklist for {string}")
    public void get_worklist(String actorName, String operator) {
        theActorCalled(actorName).attemptsTo(CaseManagementTasks.getWorklist(operator));
    }

    @When("{string} gets details for case {string}")
    public void get_details(String actorName, String caseId) {
        theActorCalled(actorName).attemptsTo(CaseManagementTasks.getCaseDetails(caseId));
    }

    @When("{string} assigns case {string} to {string}")
    public void assign_case(String actorName, String caseId, String operator) {
        theActorCalled(actorName).attemptsTo(CaseManagementTasks.assignCase(caseId, operator));
    }

    @When("{string} gets all workbaskets")
    public void get_workbaskets(String actorName) {
        theActorCalled(actorName).attemptsTo(CaseManagementTasks.getWorkbaskets());
    }

    @When("{string} gets items for workbasket {string}")
    public void get_basket_items(String actorName, String basket) {
        theActorCalled(actorName).attemptsTo(CaseManagementTasks.getWorkbasketItems(basket));
    }

    @When("{string} updates case {string} with data {string}")
    public void update_case(String actorName, String caseId, String json) {
        theActorCalled(actorName).attemptsTo(CaseManagementTasks.updateCase(caseId, json));
    }

    @When("{string} updates case {string} using prepared context")
    public void update_case_prepared(String actorName, String caseId) {
        String contextJson = theActorCalled(actorName).recall("evaluationContext");
        theActorCalled(actorName).attemptsTo(CaseManagementTasks.updateCase(caseId, contextJson));
    }

    @When("{string} deletes case {string}")
    public void delete_case(String actorName, String caseId) {
        theActorCalled(actorName).attemptsTo(CaseManagementTasks.deleteCase(caseId));
    }
}
