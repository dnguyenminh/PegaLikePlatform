package vn.com.fecredit.bpm.e2e.pages;

import net.serenitybdd.core.pages.PageObject;
import org.openqa.selenium.By;

public class DashboardPage extends PageObject {

    private static final By GREETING = By.xpath("//*[contains(text(),'Xin chào')]");
    private static final By MODULE_CARDS = By.xpath("//*[contains(@class,'card') or contains(@style,'card')]//h3 | //div[contains(@style,'cursor')]//span[string-length(normalize-space())>1]");

    public boolean isGreetingVisible() {
        return $(GREETING).isPresent();
    }

    public boolean isAt() {
        String url = getDriver().getCurrentUrl();
        return url.endsWith("/") || url.endsWith("/ui/") || url.matches(".*localhost:\\d+/?$");
    }

    public boolean hasModuleCards() {
        // Dashboard renders module cards from manifest
        return !findAll(By.xpath("//div[contains(@style,'cursor: pointer')]")).isEmpty()
            || !findAll(By.xpath("//h3")).isEmpty();
    }
}
