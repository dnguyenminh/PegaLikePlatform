package vn.com.fecredit.bpm.e2e.screenplay.tasks;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

/**
 * Screenplay task: Advance a Case to the next Stage.
 */
public class AdvanceStage {

    private final String caseId;

    private AdvanceStage(String caseId) {
        this.caseId = caseId;
    }

    public static AdvanceStage forCase(String caseId) {
        return new AdvanceStage(caseId);
    }

    public void performAs(WebDriver driver) {
        driver.findElement(By.xpath("//button[contains(text(),'Advance')]")).click();
    }
}
