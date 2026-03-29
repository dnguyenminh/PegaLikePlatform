package vn.com.fecredit.bpm.app.e2e.stepdefinitions;

import io.cucumber.java.Before;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import net.serenitybdd.screenplay.actors.OnStage;
import net.serenitybdd.screenplay.actors.OnlineCast;
import net.serenitybdd.screenplay.rest.abilities.CallAnApi;
import net.thucydides.model.util.EnvironmentVariables;
import net.thucydides.model.environment.SystemEnvironmentVariables;

import static net.serenitybdd.screenplay.actors.OnStage.theActorCalled;
import static net.serenitybdd.screenplay.rest.questions.ResponseConsequence.seeThatResponse;

public class CommonStepDefinitions {

    private EnvironmentVariables environmentVariables = SystemEnvironmentVariables.createEnvironmentVariables();

    @Before
    public void setTheStage() {
        OnStage.setTheStage(new OnlineCast());
    }

    @Given("{string} is an actor who can call the API")
    public void is_an_actor_who_can_call_the_api(String actorName) {
        String baseUrl = environmentVariables.optionalProperty("restapi.baseurl")
                .orElse("http://localhost:8080");
        theActorCalled(actorName).can(CallAnApi.at(baseUrl));
    }

    @Then("the response status code should be {int}")
    public void the_response_status_code_should_be(Integer statusCode) {
        OnStage.theActorInTheSpotlight().should(
                seeThatResponse("Checking API response status",
                        response -> response.statusCode(statusCode))
        );
    }

    @Then("the response body should contain {string} with value {string}")
    public void the_response_body_should_contain_with_value(String path, String value) {
        OnStage.theActorInTheSpotlight().should(
                seeThatResponse("Checking API response body",
                        response -> response.body(path, org.hamcrest.Matchers.hasToString(value)))
        );
    }
}
