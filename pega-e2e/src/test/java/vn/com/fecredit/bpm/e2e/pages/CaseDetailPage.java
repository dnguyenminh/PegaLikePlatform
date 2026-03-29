package vn.com.fecredit.bpm.e2e.pages;

import net.serenitybdd.core.pages.PageObject;
import org.openqa.selenium.By;

public class CaseDetailPage extends PageObject {

    private static final By BACK_BUTTON      = By.xpath("//button[contains(normalize-space(),'Quay lại')]");
    private static final By CASE_INFO_SECTION = By.xpath("//*[contains(normalize-space(),'Thông tin Case')]");
    private static final By HISTORY_SECTION  = By.xpath("//*[contains(normalize-space(),'Lịch sử')]");

    public boolean isAt() {
        return getDriver().getCurrentUrl().matches(".*/(cases|case)/[^/]+$");
    }

    public boolean hasCaseInfoSection() {
        return $(CASE_INFO_SECTION).isPresent();
    }

    public boolean hasHistorySection() {
        return $(HISTORY_SECTION).isPresent();
    }

    public void clickBack() {
        $(BACK_BUTTON).click();
    }
}
