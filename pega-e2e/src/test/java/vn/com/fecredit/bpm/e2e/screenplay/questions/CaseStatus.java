package vn.com.fecredit.bpm.e2e.screenplay.questions;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;

/**
 * Screenplay question: What is the current status of a Case?
 */
public class CaseStatus {

    private final String caseId;

    private CaseStatus(String caseId) {
        this.caseId = caseId;
    }

    public static CaseStatus of(String caseId) {
        return new CaseStatus(caseId);
    }

    public String answeredBy(WebDriver driver) {
        return driver.findElement(
            By.xpath("//*[contains(@class,'status-badge')]")
        ).getText();
    }
}
