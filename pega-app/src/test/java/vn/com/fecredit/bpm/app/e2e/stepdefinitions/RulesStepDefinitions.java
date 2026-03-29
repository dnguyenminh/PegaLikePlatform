package vn.com.fecredit.bpm.app.e2e.stepdefinitions;

import vn.com.fecredit.bpm.app.e2e.tasks.RulesEngineTasks;
import io.cucumber.java.en.When;
import static net.serenitybdd.screenplay.actors.OnStage.theActorCalled;

public class RulesStepDefinitions {

    @When("{string} creates a decision table:")
    public void create_dt(String actorName, String json) {
        theActorCalled(actorName).attemptsTo(RulesEngineTasks.createDecisionTable(json));
    }

    @When("{string} lists decision tables")
    public void list_dt(String actorName) {
        theActorCalled(actorName).attemptsTo(RulesEngineTasks.listDecisionTables());
    }

    @When("{string} evaluates decision table {string} for class {string} with input {string}")
    public void eval_dt(String actorName, String name, String className, String input) {
        theActorCalled(actorName).attemptsTo(RulesEngineTasks.evaluateDecisionTable(name, className, input));
    }

    @When("{string} evaluates decision table {string} for class {string} with the following primary page:")
    public void eval_dt_docstring(String actorName, String name, String className, String docString) {
        theActorCalled(actorName).attemptsTo(RulesEngineTasks.evaluateDecisionTable(name, className, docString));
    }

    @When("{string} evaluates decision table {string} for class {string} on step page {string} with input {string}")
    public void eval_dt_step(String actorName, String name, String className, String stepPage, String input) {
        theActorCalled(actorName).attemptsTo(RulesEngineTasks.evaluateDecisionTable(name, className, stepPage, input));
    }

    @When("{string} creates a decision tree:")
    public void create_tree(String actorName, String json) {
        theActorCalled(actorName).attemptsTo(RulesEngineTasks.createDecisionTree(json));
    }

    @When("{string} evaluates decision tree {string} for class {string} with input {string}")
    public void eval_tree(String actorName, String name, String className, String input) {
        theActorCalled(actorName).attemptsTo(RulesEngineTasks.evaluateDecisionTree(name, className, input));
    }

    @When("{string} evaluates decision tree {string} for class {string} with the following primary page:")
    public void eval_tree_docstring(String actorName, String name, String className, String docString) {
        theActorCalled(actorName).attemptsTo(RulesEngineTasks.evaluateDecisionTree(name, className, docString));
    }

    @When("{string} creates a when rule:")
    public void create_when(String actorName, String json) {
        theActorCalled(actorName).attemptsTo(RulesEngineTasks.createWhenRule(json));
    }

    @When("{string} evaluates when rule {string} for class {string} with input {string}")
    public void eval_when(String actorName, String name, String className, String input) {
        theActorCalled(actorName).attemptsTo(RulesEngineTasks.evaluateWhenRule(name, className, input));
    }

    @When("{string} evaluates when rule {string} for class {string} with the following primary page:")
    public void eval_when_docstring(String actorName, String name, String className, String docString) {
        theActorCalled(actorName).attemptsTo(RulesEngineTasks.evaluateWhenRule(name, className, docString));
    }

    @When("{string} evaluates when rule {string} for class {string} on step page {string} with input {string}")
    public void eval_when_step(String actorName, String name, String className, String stepPage, String input) {
        theActorCalled(actorName).attemptsTo(RulesEngineTasks.evaluateWhenRule(name, className, stepPage, input));
    }

    @When("{string} creates a data transform:")
    public void create_dt_trans(String actorName, String json) {
        theActorCalled(actorName).attemptsTo(RulesEngineTasks.createDataTransform(json));
    }

    @When("{string} executes data transform {string} for class {string} with input {string}")
    public void exec_dt_trans(String actorName, String name, String className, String input) {
        theActorCalled(actorName).attemptsTo(RulesEngineTasks.executeDataTransform(name, className, input));
    }

    @When("{string} executes data transform {string} for class {string} with the following primary page:")
    public void exec_dt_trans_docstring(String actorName, String name, String className, String docString) {
        theActorCalled(actorName).attemptsTo(RulesEngineTasks.executeDataTransform(name, className, docString));
    }

    @When("{string} prepares the following evaluation context:")
    public void prepare_context(String actorName, String contextJson) {
        theActorCalled(actorName).remember("evaluationContext", contextJson);
    }

    @When("{string} evaluates {string} {string} for class {string} with the following context:")
    public void eval_rule_with_context(String actorName, String ruleType, String name, String className, String contextJson) {
        theActorCalled(actorName).attemptsTo(RulesEngineTasks.evaluateRuleWithContext(name, ruleType, className, contextJson));
    }

    @When("{string} evaluates {string} {string} for class {string} using prepared context")
    public void eval_rule_prepared(String actorName, String ruleType, String name, String className) {
        String contextJson = theActorCalled(actorName).recall("evaluationContext");
        theActorCalled(actorName).attemptsTo(RulesEngineTasks.evaluateRuleWithContext(name, ruleType, className, contextJson));
    }

    @When("{string} resolves rule {string} of type {string} for class {string}")
    public void resolve_rule(String actorName, String name, String type, String className) {
        theActorCalled(actorName).attemptsTo(RulesEngineTasks.resolveRule(name, type, className));
    }

    @When("{string} gets all rules")
    public void get_all_rules(String actorName) {
        theActorCalled(actorName).attemptsTo(RulesEngineTasks.getAllRules());
    }

    @When("{string} deletes decision table {int}")
    public void delete_dt(String actorName, Integer id) {
        theActorCalled(actorName).attemptsTo(RulesEngineTasks.deleteDecisionTable(id.longValue()));
    }

    @When("{string} updates when rule {int} with expression {string}")
    public void update_when(String actorName, Integer id, String expr) {
        theActorCalled(actorName).attemptsTo(RulesEngineTasks.updateWhenRule(id.longValue(), expr));
    }

    @When("{string} exports ruleset {string} version {string}")
    public void export_rs(String actorName, String name, String version) {
        theActorCalled(actorName).attemptsTo(RulesEngineTasks.exportRuleset(name, version));
    }
}
