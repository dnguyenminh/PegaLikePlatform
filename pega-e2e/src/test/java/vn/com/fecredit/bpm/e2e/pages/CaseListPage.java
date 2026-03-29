package vn.com.fecredit.bpm.e2e.pages;

import net.serenitybdd.core.pages.PageObject;
import org.openqa.selenium.By;

public class CaseListPage extends PageObject {

    private static final By PAGE_TITLE    = By.xpath("//h1[normalize-space()='Cases'] | //h2[normalize-space()='Cases']");
    private static final By CREATE_BUTTON = By.xpath("//button[contains(normalize-space(),'Tạo Case')]");
    private static final By CASE_ROWS     = By.xpath("//tr[contains(@style,'cursor')] | //div[contains(@class,'case-row')]");

    public boolean isAt() {
        return getDriver().getCurrentUrl().contains("/cases") && $(PAGE_TITLE).isPresent();
    }

    public boolean isTitleVisible() {
        return $(PAGE_TITLE).isPresent();
    }

    public boolean isCreateButtonVisible() {
        return $(CREATE_BUTTON).isPresent();
    }

    public void clickCreateCase() {
        $(CREATE_BUTTON).click();
    }

    public void clickCaseRow(String caseId) {
        $(By.xpath("//td[contains(text(),'" + caseId + "')] | //div[contains(text(),'" + caseId + "')]")).click();
    }

    public boolean hasCasesDisplayed() {
        return !findAll(CASE_ROWS).isEmpty();
    }

    public boolean hasStatusBadge(String status) {
        return $(By.xpath("//*[normalize-space()='" + status + "']")).isPresent();
    }
}
