package vn.com.fecredit.bpm.e2e.screenplay.tasks;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import vn.com.fecredit.bpm.e2e.context.WorldContext;

import java.time.Duration;

/**
 * Screenplay Task: Open a case from the worklist in Operator Portal.
 */
public class OpenCase {

    private final String caseId;

    private OpenCase(String caseId) { this.caseId = caseId; }

    public static OpenCase withId(String caseId) { return new OpenCase(caseId); }

    public void performAs() {
        WebDriver driver = WorldContext.getDriver();
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(15));

        // Find case row in worklist and click
        By caseLink = By.xpath("//tr[contains(.,'" + caseId + "')]//a | //*[contains(text(),'" + caseId + "')]");
        wait.until(ExpectedConditions.elementToBeClickable(caseLink));
        driver.findElement(caseLink).click();

        // Wait for case detail to load (3-column layout)
        By caseHeader = By.xpath("//*[contains(@class,'case-header')] | //*[contains(text(),'" + caseId + "')]");
        wait.until(ExpectedConditions.visibilityOfElementLocated(caseHeader));
    }
}
