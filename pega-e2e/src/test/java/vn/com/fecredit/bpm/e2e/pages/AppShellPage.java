package vn.com.fecredit.bpm.e2e.pages;

import net.serenitybdd.core.pages.PageObject;
import org.openqa.selenium.By;

public class AppShellPage extends PageObject {

    private static final By SIDEBAR_COLLAPSE_BTN = By.xpath("//button[@title='Thu gọn']");
    private static final By SIDEBAR_EXPAND_BTN   = By.xpath("//button[@title='Mở rộng']");
    private static final By LOGOUT_BUTTON        = By.xpath("//button[contains(normalize-space(),'Logout')]");
    private static final By DASHBOARD_LINK       = By.xpath("//a[.//span[normalize-space()='Dashboard']]");

    public By navLinkByLabel(String label) {
        return By.xpath("//a[.//span[normalize-space()='" + label + "']]");
    }

    public void clickNavLink(String label) {
        $(navLinkByLabel(label)).click();
    }

    public void clickLogout() {
        $(LOGOUT_BUTTON).click();
    }

    public void collapseSidebar() {
        $(SIDEBAR_COLLAPSE_BTN).click();
    }

    public void expandSidebar() {
        $(SIDEBAR_EXPAND_BTN).click();
    }

    public boolean isSidebarCollapsed() {
        return $(SIDEBAR_EXPAND_BTN).isPresent() && $(SIDEBAR_EXPAND_BTN).isDisplayed();
    }

    public boolean isSidebarExpanded() {
        return $(SIDEBAR_COLLAPSE_BTN).isPresent() && $(SIDEBAR_COLLAPSE_BTN).isDisplayed();
    }

    public boolean isNavLinkVisible(String label) {
        return $(navLinkByLabel(label)).isPresent();
    }

    public boolean isLoggedIn() {
        return $(LOGOUT_BUTTON).isPresent();
    }
}
