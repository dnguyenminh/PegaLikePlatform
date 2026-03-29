package vn.com.fecredit.bpm.reporting.domain;

import java.util.List;
import java.util.Map;

/**
 * Sealed interface for 7 dashboard widget types.
 */
public sealed interface DashboardWidget
        permits DashboardWidget.KPIWidget,
                DashboardWidget.ChartWidget,
                DashboardWidget.WorklistWidget,
                DashboardWidget.TableWidget,
                DashboardWidget.SLAGaugeWidget,
                DashboardWidget.PulseWidget,
                DashboardWidget.CustomWidget {

    String id();
    String title();

    record KPIWidget(
            String id, String title,
            String metricQuery, String unit,
            String trend, double value
    ) implements DashboardWidget {}

    record ChartWidget(
            String id, String title,
            String chartType, // BAR, LINE, PIE, DONUT, AREA
            String reportId,
            String xAxis, String yAxis,
            List<Map<String, Object>> data
    ) implements DashboardWidget {}

    record WorklistWidget(
            String id, String title,
            String operatorId, String queueId,
            int maxItems
    ) implements DashboardWidget {}

    record TableWidget(
            String id, String title,
            String reportId,
            List<String> columns,
            int pageSize
    ) implements DashboardWidget {}

    record SLAGaugeWidget(
            String id, String title,
            String caseTypeId,
            double metPercent, double breachedPercent,
            String timeRange
    ) implements DashboardWidget {}

    record PulseWidget(
            String id, String title,
            String feedType, // CASE_UPDATES, SYSTEM_EVENTS, USER_ACTIVITY
            int maxItems
    ) implements DashboardWidget {}

    record CustomWidget(
            String id, String title,
            String componentRef,
            Map<String, Object> config
    ) implements DashboardWidget {}
}
