package vn.com.fecredit.bpm.e2e.screenplay.tasks;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import vn.com.fecredit.bpm.e2e.context.WorldContext;

import java.time.Duration;
import java.util.Map;

/**
 * Screenplay Task: Fill form fields in the Work Area.
 */
public class FillForm {

    private final Map<String, String> fieldValues;

    private FillForm(Map<String, String> fieldValues) { this.fieldValues = fieldValues; }

    public static FillForm withData(Map<String, String> data) { return new FillForm(data); }

    public void performAs() {
        WebDriver driver = WorldContext.getDriver();
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));

        for (var entry : fieldValues.entrySet()) {
            String fieldName = entry.getKey();
            String value = entry.getValue();

            // Try multiple strategies to find the field
            By fieldLocator = By.xpath(
                "//input[@name='" + fieldName + "'] | " +
                "//input[@placeholder='" + fieldName + "'] | " +
                "//label[contains(text(),'" + fieldName + "')]/following::input[1] | " +
                "//input[contains(@id,'" + fieldName + "')]"
            );

            wait.until(ExpectedConditions.visibilityOfElementLocated(fieldLocator));
            WebElement field = driver.findElement(fieldLocator);
            field.clear();
            field.sendKeys(value);
        }
    }
}
