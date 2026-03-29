package vn.com.fecredit.bpm.e2e.screenplay.tasks;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import vn.com.fecredit.bpm.e2e.context.WorldContext;

import java.time.Duration;

/**
 * Screenplay Task: Click an action button (Submit, Approve, Reject, etc.)
 */
public class SubmitForm {

    private final String buttonLabel;

    private SubmitForm(String buttonLabel) { this.buttonLabel = buttonLabel; }

    public static SubmitForm withAction(String label) { return new SubmitForm(label); }

    public void performAs() {
        WebDriver driver = WorldContext.getDriver();
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));

        By button = By.xpath(
            "//button[contains(text(),'" + buttonLabel + "')] | " +
            "//button[.//span[contains(text(),'" + buttonLabel + "')]]"
        );
        wait.until(ExpectedConditions.elementToBeClickable(button));
        driver.findElement(button).click();
    }
}
