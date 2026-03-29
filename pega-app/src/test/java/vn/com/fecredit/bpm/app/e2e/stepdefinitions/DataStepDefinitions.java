package vn.com.fecredit.bpm.app.e2e.stepdefinitions;

import vn.com.fecredit.bpm.app.e2e.tasks.DataModelTasks;
import io.cucumber.java.en.When;
import static net.serenitybdd.screenplay.actors.OnStage.theActorCalled;

public class DataStepDefinitions {

    @When("{string} creates a class:")
    public void create_class(String actorName, String json) {
        theActorCalled(actorName).attemptsTo(DataModelTasks.createClass(json));
    }

    @When("{string} gets all classes")
    public void get_classes(String actorName) {
        theActorCalled(actorName).attemptsTo(DataModelTasks.getAllClasses());
    }

    @When("{string} creates a property:")
    public void create_property(String actorName, String json) {
        theActorCalled(actorName).attemptsTo(DataModelTasks.createProperty(json));
    }

    @When("{string} gets properties for {string}")
    public void get_props(String actorName, String className) {
        theActorCalled(actorName).attemptsTo(DataModelTasks.getProperties(className));
    }

    @When("{string} lists data pages")
    public void list_pages(String actorName) {
        theActorCalled(actorName).attemptsTo(DataModelTasks.listDataPages());
    }

    @When("{string} creates a data page:")
    public void create_dp(String actorName, String json) {
        theActorCalled(actorName).attemptsTo(DataModelTasks.createDataPage(json));
    }

    @When("{string} loads data page {string} with params {string}")
    public void load_page(String actorName, String name, String params) {
        theActorCalled(actorName).attemptsTo(DataModelTasks.loadDataPage(name, params));
    }

    @When("{string} loads data page {string} using prepared context")
    public void load_page_prepared(String actorName, String name) {
        String contextJson = theActorCalled(actorName).recall("evaluationContext");
        theActorCalled(actorName).attemptsTo(DataModelTasks.loadDataPage(name, contextJson));
    }

    @When("{string} lists connectors")
    public void list_connectors(String actorName) {
        theActorCalled(actorName).attemptsTo(DataModelTasks.listConnectors());
    }

    @When("{string} creates a connector:")
    public void create_conn(String actorName, String json) {
        theActorCalled(actorName).attemptsTo(DataModelTasks.createConnector(json));
    }

    @When("{string} executes connector {string} with input {string}")
    public void exec_conn(String actorName, String name, String input) {
        theActorCalled(actorName).attemptsTo(DataModelTasks.executeConnectorByName(name, input));
    }

    @When("{string} executes connector {string} using prepared context")
    public void exec_conn_prepared(String actorName, String name) {
        String contextJson = theActorCalled(actorName).recall("evaluationContext");
        theActorCalled(actorName).attemptsTo(DataModelTasks.executeConnectorByName(name, contextJson));
    }

    @When("{string} gets clipboard page {string} for session {string}")
    public void get_clipboard(String actorName, String page, String session) {
        theActorCalled(actorName).attemptsTo(DataModelTasks.getClipboardPage(session, page));
    }

    @When("{string} updates clipboard page {string} for session {string} with:")
    public void update_clipboard(String actorName, String page, String session, String json) {
        theActorCalled(actorName).attemptsTo(DataModelTasks.updateClipboard(session, page, json));
    }

    @When("{string} updates clipboard page {string} for session {string} with prepared context")
    public void update_clipboard_prepared(String actorName, String page, String session) {
        String contextJson = theActorCalled(actorName).recall("evaluationContext");
        theActorCalled(actorName).attemptsTo(DataModelTasks.updateClipboard(session, page, contextJson));
    }

    @When("{string} clears cache for data page {string}")
    public void clear_cache(String actorName, String name) {
        theActorCalled(actorName).attemptsTo(DataModelTasks.clearDataPageCache(name));
    }

    @When("{string} tests connectivity for connector {int}")
    public void test_conn(String actorName, Integer id) {
        theActorCalled(actorName).attemptsTo(DataModelTasks.testConnectorConnectivity(id.longValue()));
    }

    @When("{string} creates data source {string} of type {string}")
    public void create_source(String actorName, String name, String type) {
        theActorCalled(actorName).attemptsTo(DataModelTasks.createDataSource(name, type));
    }

    @When("{string} gets data transform {string}")
    public void get_dt(String actorName, String name) {
        theActorCalled(actorName).attemptsTo(DataModelTasks.getDataTransform(name));
    }

    @When("{string} lists all properties")
    public void list_all_props(String actorName) {
        theActorCalled(actorName).attemptsTo(DataModelTasks.getAllProperties());
    }

    @When("{string} deletes class {string}")
    public void delete_class(String actorName, String className) {
        theActorCalled(actorName).attemptsTo(DataModelTasks.deleteClass(className));
    }

    @When("{string} exports data model for {string}")
    public void export_dm(String actorName, String className) {
        theActorCalled(actorName).attemptsTo(DataModelTasks.exportDataModel(className));
    }
}
