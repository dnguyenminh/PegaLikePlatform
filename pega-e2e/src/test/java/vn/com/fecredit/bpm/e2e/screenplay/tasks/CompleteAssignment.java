package vn.com.fecredit.bpm.e2e.screenplay.tasks;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

/**
 * Screenplay task: Complete an Assignment in the Case Worker UI.
 */
public class CompleteAssignment {

    private final String assignmentId;

    private CompleteAssignment(String assignmentId) {
        this.assignmentId = assignmentId;
    }

    public static CompleteAssignment withId(String assignmentId) {
        return new CompleteAssignment(assignmentId);
    }

    public void performAs(WebDriver driver) {
        driver.findElement(By.xpath("//button[contains(text(),'Submit')]")).click();
    }
}
