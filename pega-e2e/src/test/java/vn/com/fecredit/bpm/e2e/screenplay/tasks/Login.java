package vn.com.fecredit.bpm.e2e.screenplay.tasks;

import net.serenitybdd.screenplay.Actor;
import net.serenitybdd.screenplay.Performable;
import net.serenitybdd.screenplay.Task;
import net.serenitybdd.screenplay.actions.Click;
import net.serenitybdd.screenplay.actions.Enter;
import net.serenitybdd.screenplay.waits.WaitUntil;
import net.serenitybdd.screenplay.matchers.WebElementStateMatchers;
import org.openqa.selenium.By;

public class Login implements Task {

    private final String username;
    private final String password;

    private static final By USERNAME_INPUT = By.xpath("//input[@placeholder='Username']");
    private static final By PASSWORD_INPUT = By.xpath("//input[@placeholder='Password']");
    private static final By SUBMIT_BUTTON  = By.xpath("//button[normalize-space()='Đăng nhập']");

    private Login(String username, String password) {
        this.username = username;
        this.password = password;
    }

    public static Login withCredentials(String username, String password) {
        return new Login(username, password);
    }

    @Override
    public <T extends Actor> void performAs(T actor) {
        actor.attemptsTo(
            WaitUntil.the(USERNAME_INPUT, WebElementStateMatchers.isVisible()).forNoMoreThan(10).seconds(),
            Enter.theValue(username).into(USERNAME_INPUT),
            Enter.theValue(password).into(PASSWORD_INPUT),
            Click.on(SUBMIT_BUTTON)
        );
    }

    public static Performable as(String username, String password) {
        return withCredentials(username, password);
    }
}
