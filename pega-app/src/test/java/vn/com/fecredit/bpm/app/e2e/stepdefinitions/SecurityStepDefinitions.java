package vn.com.fecredit.bpm.app.e2e.stepdefinitions;

import vn.com.fecredit.bpm.app.e2e.tasks.SecurityTasks;
import io.cucumber.java.en.When;
import static net.serenitybdd.screenplay.actors.OnStage.theActorCalled;

public class SecurityStepDefinitions {

    @When("{string} creates an operator profile:")
    public void create_op(String actorName, String json) {
        theActorCalled(actorName).attemptsTo(SecurityTasks.createOperator(json));
    }

    @When("{string} creates an operator profile using prepared context")
    public void create_op_prepared(String actorName) {
        String contextJson = theActorCalled(actorName).recall("evaluationContext");
        theActorCalled(actorName).attemptsTo(SecurityTasks.createOperator(contextJson));
    }

    @When("{string} gets all operators")
    public void get_ops(String actorName) {
        theActorCalled(actorName).attemptsTo(SecurityTasks.getAllOperators());
    }

    @When("{string} gets profile for operator {string}")
    public void get_profile(String actorName, String id) {
        theActorCalled(actorName).attemptsTo(SecurityTasks.getOperatorProfile(id));
    }

    @When("{string} creates an access group:")
    public void create_ag(String actorName, String json) {
        theActorCalled(actorName).attemptsTo(SecurityTasks.createAccessGroup(json));
    }

    @When("{string} creates an access group using prepared context")
    public void create_ag_prepared(String actorName) {
        String contextJson = theActorCalled(actorName).recall("evaluationContext");
        theActorCalled(actorName).attemptsTo(SecurityTasks.createAccessGroup(contextJson));
    }

    @When("{string} lists access groups")
    public void list_ag(String actorName) {
        theActorCalled(actorName).attemptsTo(SecurityTasks.listAccessGroups());
    }

    @When("{string} logs in as {string} with password {string}")
    public void login(String actorName, String id, String pwd) {
        theActorCalled(actorName).attemptsTo(SecurityTasks.login(id, pwd));
    }

    @When("{string} checks access for {string} on {string} for action {string}")
    public void check_access(String actorName, String id, String res, String act) {
        theActorCalled(actorName).attemptsTo(SecurityTasks.checkAccess(id, res, act));
    }

    @When("{string} gets ruleset stack for {string}")
    public void get_stack(String actorName, String id) {
        theActorCalled(actorName).attemptsTo(SecurityTasks.getRulesetStack(id));
    }

    @When("{string} updates access groups for {string} to {string}")
    public void update_ag(String actorName, String id, String json) {
        theActorCalled(actorName).attemptsTo(SecurityTasks.updateAccessGroups(id, json));
    }

    @When("{string} disables operator {string}")
    public void disable_op(String actorName, String id) {
        theActorCalled(actorName).attemptsTo(SecurityTasks.disableOperator(id));
    }

    @When("{string} lists active security sessions")
    public void list_sessions(String actorName) {
        theActorCalled(actorName).attemptsTo(SecurityTasks.listSessions());
    }

    @When("{string} creates security role {string}")
    public void create_role(String actorName, String name) {
        theActorCalled(actorName).attemptsTo(SecurityTasks.createRole(name));
    }

    @When("{string} assigns role {string} to access group {string}")
    public void assign_role(String actorName, String role, String group) {
        theActorCalled(actorName).attemptsTo(SecurityTasks.assignRoleToAccessGroup(group, role));
    }

    @When("{string} deletes access group {string}")
    public void delete_ag(String actorName, String name) {
        theActorCalled(actorName).attemptsTo(SecurityTasks.deleteAccessGroup(name));
    }
}
