package vn.com.fecredit.bpm.e2e.stepdefs;

import io.cucumber.java.vi.*;
import vn.com.fecredit.bpm.e2e.context.WorldContext;

/**
 * Step definitions for Case Type Designer UAT.
 */
public class CaseTypeDesignerUATStepDefs {

    @Thì("tôi thấy {int} tabs: Workflow, Data Model, Views, Settings")
    public void seeTabs(int count) { /* verify tabs */ }

    @Khi("tôi click tab {string}")
    public void clickTab(String tab) { /* click tab */ }

    @Thì("tab {string} hiển thị nội dung tương ứng")
    public void tabShowsContent(String tab) { /* verify */ }

    @Khi("tôi nhấn nút [data-testid={string}] trên Workflow tab")
    public void clickOnWorkflowTab(String testId) { /* click */ }

    @Và("tôi nhập tên Stage {string}")
    public void enterStageName(String name) { /* fill */ }

    @Và("tôi chọn transition type {string}")
    public void selectTransition(String type) { /* select */ }

    @Thì("Stage {string} xuất hiện trên pipeline")
    public void stageOnPipeline(String name) { /* verify */ }

    @Khi("tôi thêm Process {string} vào Stage {string}")
    public void addProcess(String process, String stage) { /* add */ }

    @Và("tôi cấu hình Stage transition là {string}")
    public void configTransition(String type) { /* config */ }

    @Và("tôi nhập When Expression {string}")
    public void enterWhenExpr(String expr) { /* fill */ }

    @Khi("tôi click vào Stage {string}")
    public void clickStage(String name) { /* click */ }

    @Thì("Context Panel bên phải hiển thị cấu hình cho Stage")
    public void contextPanelVisible() { /* verify */ }

    @Khi("tôi switch sang tab Data Model")
    public void switchToDataModel() { /* click tab */ }

    @Và("tôi thêm field {string} loại {string}")
    public void addField(String name, String type) { /* add field */ }

    @Cho("Case Type {string} đã tồn tại")
    public void caseTypeExists(String name) { /* seed */ }

    @Cho("đã có Case Type {string} với {int} stages")
    public void caseTypeWithStages(String name, int stages) { /* seed */ }

    @Khi("tôi thêm Alternate Stage {string}")
    public void addAlternateStage(String name) { /* add */ }

    @Thì("Alternate Stage hiển thị bên dưới pipeline chính")
    public void alternateStageBelow() { /* verify */ }
}
