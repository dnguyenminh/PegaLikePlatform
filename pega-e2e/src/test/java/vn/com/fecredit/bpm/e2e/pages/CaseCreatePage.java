package vn.com.fecredit.bpm.e2e.pages;

import net.serenitybdd.core.pages.PageObject;
import org.openqa.selenium.By;
import org.openqa.selenium.support.ui.Select;

public class CaseCreatePage extends PageObject {

    private static final By CASE_TYPE_INPUT = By.xpath("//input[@placeholder='VD: LoanApplication'] | //input[@name='caseTypeId'] | //input[@id='caseTypeId']");
    private static final By PRIORITY_SELECT = By.xpath("//select[@name='priority'] | //select[@id='priority']");
    private static final By SUBMIT_BUTTON   = By.xpath("//button[@type='submit'] | //button[contains(normalize-space(),'Tạo')]");
    private static final By BACK_BUTTON     = By.xpath("//button[contains(normalize-space(),'Quay lại')]");
    private static final By FORM_TITLE      = By.xpath("//*[contains(normalize-space(),'Tạo Case Mới') or contains(normalize-space(),'Tạo case')]");

    public boolean isAt() {
        return getDriver().getCurrentUrl().contains("/cases/new") || $(FORM_TITLE).isPresent();
    }

    public void enterCaseTypeId(String caseTypeId) {
        $(CASE_TYPE_INPUT).clear();
        $(CASE_TYPE_INPUT).sendKeys(caseTypeId);
    }

    public void selectPriority(String priority) {
        new Select($(PRIORITY_SELECT).getWrappedElement()).selectByValue(priority);
    }

    public void clickSubmit() {
        $(SUBMIT_BUTTON).click();
    }

    public void clickBack() {
        $(BACK_BUTTON).click();
    }

    public boolean hasField(String fieldLabel) {
        return $(By.xpath("//*[contains(normalize-space(),'" + fieldLabel + "')]")).isPresent();
    }

    public boolean hasPriorityOption(String option) {
        return $(By.xpath("//option[normalize-space()='" + option + "']")).isPresent();
    }
}
