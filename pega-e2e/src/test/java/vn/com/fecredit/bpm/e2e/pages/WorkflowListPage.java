package vn.com.fecredit.bpm.e2e.pages;

import net.serenitybdd.core.pages.PageObject;
import org.openqa.selenium.By;

public class WorkflowListPage extends PageObject {

    private static final By PAGE_TITLE    = By.xpath("//*[contains(normalize-space(),'Flows') or contains(normalize-space(),'Workflow')]");
    private static final By CREATE_BUTTON = By.xpath("//button[contains(normalize-space(),'Tạo Flow') or contains(normalize-space(),'New Flow')]");

    public boolean isAt() {
        return getDriver().getCurrentUrl().contains("/workflow");
    }

    public boolean isTitleVisible() {
        return $(PAGE_TITLE).isPresent();
    }

    public boolean isCreateButtonVisible() {
        return $(CREATE_BUTTON).isPresent();
    }

    public void clickCreateFlow() {
        $(CREATE_BUTTON).click();
    }

    public boolean hasFlowWithStatus(String status) {
        return $(By.xpath("//*[normalize-space()='" + status + "']")).isPresent();
    }
}
