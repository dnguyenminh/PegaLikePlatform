package vn.com.fecredit.bpm.e2e.screenplay.tasks;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

/**
 * Screenplay task: Create a new Case via the Operator Portal UI.
 */
public class CreateCase {

    private final String caseTypeId;
    private final String priority;

    private CreateCase(String caseTypeId, String priority) {
        this.caseTypeId = caseTypeId;
        this.priority = priority;
    }

    public static CreateCase withType(String caseTypeId) {
        return new CreateCase(caseTypeId, "MEDIUM");
    }

    public CreateCase andPriority(String priority) {
        return new CreateCase(this.caseTypeId, priority);
    }

    public void performAs(WebDriver driver) {
        driver.findElement(By.xpath("//button[contains(text(),'Tạo Case')]")).click();
        driver.findElement(By.name("caseTypeId")).sendKeys(caseTypeId);
        driver.findElement(By.xpath("//button[@type='submit']")).click();
    }
}
