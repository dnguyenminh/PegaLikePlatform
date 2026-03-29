package vn.com.fecredit.bpm.e2e.pages;

import net.serenitybdd.core.pages.PageObject;
import org.openqa.selenium.By;

public class SLADashboardPage extends PageObject {

    private static final By PAGE_TITLE = By.xpath("//*[contains(normalize-space(),'SLA') or contains(normalize-space(),'Service Level')]");
    private static final By METRICS    = By.xpath("//*[contains(normalize-space(),'Compliance') or contains(normalize-space(),'Breached')]");

    public boolean isAt() {
        return getDriver().getCurrentUrl().contains("/sla");
    }

    public boolean isTitleVisible() {
        return $(PAGE_TITLE).isPresent();
    }

    public boolean hasMetrics() {
        return $(METRICS).isPresent();
    }
}
