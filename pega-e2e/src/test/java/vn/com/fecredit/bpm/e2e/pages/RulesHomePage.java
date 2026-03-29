package vn.com.fecredit.bpm.e2e.pages;

import net.serenitybdd.core.pages.PageObject;
import org.openqa.selenium.By;

public class RulesHomePage extends PageObject {

    private static final By PAGE_TITLE         = By.xpath("//*[contains(normalize-space(),'Business Rules') or contains(normalize-space(),'Rules')]");
    private static final By DECISION_TABLE_CARD = By.xpath("//*[contains(normalize-space(),'Decision Table')]");
    private static final By DECISION_TREE_CARD  = By.xpath("//*[contains(normalize-space(),'Decision Tree')]");

    public boolean isAt() {
        return getDriver().getCurrentUrl().contains("/rules") || getDriver().getCurrentUrl().contains("/decision");
    }

    public boolean isTitleVisible() {
        return $(PAGE_TITLE).isPresent();
    }

    public boolean hasDecisionTableCard() {
        return $(DECISION_TABLE_CARD).isPresent();
    }

    public boolean hasDecisionTreeCard() {
        return $(DECISION_TREE_CARD).isPresent();
    }

    public void clickDecisionTableCard() {
        $(DECISION_TABLE_CARD).click();
    }

    public void clickDecisionTreeCard() {
        $(DECISION_TREE_CARD).click();
    }
}
