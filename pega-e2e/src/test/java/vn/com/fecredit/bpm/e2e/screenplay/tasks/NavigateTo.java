package vn.com.fecredit.bpm.e2e.screenplay.tasks;

import net.serenitybdd.screenplay.Actor;
import net.serenitybdd.screenplay.Task;
import net.serenitybdd.screenplay.actions.Click;
import net.serenitybdd.screenplay.actions.Open;
import org.openqa.selenium.By;
import vn.com.fecredit.bpm.e2e.config.DriverConfig;

public class NavigateTo implements Task {

    private final String path;

    private NavigateTo(String path) {
        this.path = path;
    }

    public static NavigateTo page(String path) {
        return new NavigateTo(path);
    }

    public static NavigateTo loginPage() {
        return new NavigateTo("/login");
    }

    public static NavigateTo dashboard() {
        return new NavigateTo("/");
    }

    public static NavigateTo casesPage() {
        return new NavigateTo("/cases");
    }

    public static NavigateTo workflowPage() {
        return new NavigateTo("/workflow");
    }

    public static NavigateTo rulesPage() {
        return new NavigateTo("/rules");
    }

    public static NavigateTo slaPage() {
        return new NavigateTo("/sla");
    }

    @Override
    public <T extends Actor> void performAs(T actor) {
        actor.attemptsTo(Open.url(DriverConfig.APP_URL + path));
    }

    /** Click a sidebar nav link by label text */
    public static Task clickNavLink(String label) {
        return Task.where("click nav link: " + label,
            Click.on(By.xpath("//a[.//span[normalize-space()='" + label + "']]"))
        );
    }
}
