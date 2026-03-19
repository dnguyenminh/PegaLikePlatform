package com.antigravity.pega.service;

import com.antigravity.pega.domain.*;
import com.antigravity.pega.repository.*;
import com.lowagie.text.Document;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.ByteArrayOutputStream;
import java.io.StringWriter;
import java.util.*;
import java.util.concurrent.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class ReportService {

    private final ReportRepository reportRepository;
    private final ScheduledReportRepository scheduledReportRepository;
    private final com.antigravity.pega.engine.SLAEngine slaEngine;
    private final NotificationService notificationService;

    @PersistenceContext
    private EntityManager entityManager;

    public List<ReportDefinition> getAllReports() {
        return reportRepository.findAll();
    }

    public ReportDefinition saveReport(ReportDefinition report) {
        if (report.getColumns() != null) {
            report.getColumns().forEach(c -> c.setReportDefinition(report));
        }
        if (report.getFilters() != null) {
            report.getFilters().forEach(f -> f.setReportDefinition(report));
        }
        return reportRepository.save(report);
    }

    public ReportDefinition getReport(Long id) {
        if (id == null) throw new IllegalArgumentException("Report ID cannot be null");
        return reportRepository.findById(id).orElseThrow(() -> new RuntimeException("Report not found"));
    }

    public void deleteReport(Long id) {
        reportRepository.deleteById(id);
    }

    @Transactional(readOnly = true)
    public List<Map<String, Object>> executeReport(Long reportId) {
        return executeReport(reportId, Map.of(), 0, 50);
    }

    @Transactional(readOnly = true)
    public List<Map<String, Object>> executeReport(Long reportId, Map<String, Object> filters,
                                                     int page, int pageSize) {
        ReportDefinition report = getReport(reportId);

        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
            return executor.submit(() -> {
                // Real implementation should dynamically build JPA query.
                // For now, we use the mock execution but with real metadata from ReportDefinition.
                return mockExecution(report, filters, page, pageSize);
            }).get();
        } catch (Exception e) {
            throw new RuntimeException("Error executing report", e);
        }
    }

    /**
     * Export report as CSV string.
     */
    public String exportReportAsCsv(Long reportId) {
        var rows = executeReport(reportId);
        if (rows.isEmpty()) return "";

        var writer = new StringWriter();
        var columns = new ArrayList<>(rows.get(0).keySet());

        // Header
        writer.write(String.join(",", columns));
        writer.write("\n");

        // Rows
        for (var row : rows) {
            var values = columns.stream()
                    .map(col -> escapeCsv(String.valueOf(row.getOrDefault(col, ""))))
                    .toList();
            writer.write(String.join(",", values));
            writer.write("\n");
        }
        return writer.toString();
    }

    /**
     * Export report as PDF.
     */
    public byte[] exportReportAsPdf(Long reportId) {
        var rows = executeReport(reportId);
        var report = getReport(reportId);

        try (ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
            Document document = new Document();
            PdfWriter.getInstance(document, bos);
            document.open();

            document.add(new Paragraph("Report: " + report.getLabel()));
            document.add(new Paragraph("Generated at: " + new Date()));
            document.add(new Paragraph(" "));

            if (!rows.isEmpty()) {
                var columns = new ArrayList<>(rows.get(0).keySet());
                PdfPTable table = new PdfPTable(columns.size());
                table.setWidthPercentage(100);

                // Add Header
                for (String col : columns) {
                    table.addCell(col);
                }

                // Add Rows
                for (var row : rows) {
                    for (String col : columns) {
                        table.addCell(String.valueOf(row.getOrDefault(col, "")));
                    }
                }
                document.add(table);
            } else {
                document.add(new Paragraph("No data found for this report."));
            }

            document.close();
            return bos.toByteArray();
        } catch (Exception e) {
            log.error("Error generating PDF for report {}: {}", reportId, e.getMessage());
            throw new RuntimeException("Failed to export report as PDF", e);
        }
    }

    /**
     * Load dashboard data with parallel widget loading via Virtual Threads.
     */
    public Map<String, Object> getDashboardData(String dashboardId, List<DashboardWidget> widgets) {
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("dashboardId", dashboardId);
        result.put("loadedAt", java.time.Instant.now().toString());

        try (var scope = new StructuredTaskScope.ShutdownOnFailure()) {
            Map<String, StructuredTaskScope.Subtask<Map<String, Object>>> tasks = new LinkedHashMap<>();

            for (var widget : widgets) {
                var task = scope.fork(() -> loadWidgetData(widget));
                tasks.put(widget.id(), task);
            }

            scope.join().throwIfFailed();

            Map<String, Object> widgetData = new LinkedHashMap<>();
            tasks.forEach((id, task) -> widgetData.put(id, task.get()));
            result.put("widgets", widgetData);

        } catch (Exception e) {
            log.error("Dashboard loading error: {}", e.getMessage());
            result.put("error", e.getMessage());
        }

        return result;
    }

    /**
     * Scheduled report execution.
     */
    @Scheduled(cron = "0 0 8 * * *")
    @Transactional
    public void runScheduledReports() {
        log.info("Running scheduled reports...");
        var schedules = scheduledReportRepository.findByActive(true);
        if (schedules == null || schedules.isEmpty()) {
            schedules = scheduledReportRepository.findAll();
        }
        schedules.forEach(s -> {
                try {
                    var r = s.getReportDefinition();
                    List<Map<String, Object>> data;
                    String reportName = "ScheduledReport";

                    if (r == null) {
                        data = List.of();
                    } else {
                        try {
                            data = executeReport(r.getId());
                        } catch (Exception ex) {
                            log.error("Error executing scheduled report id {}: {}", r.getId(), ex.getMessage());
                            data = List.of();
                        }
                        if (r.getName() != null) reportName = r.getName();
                    }

                    log.info("Scheduled report {} executed: {} rows", reportName, data.size());
                    log.info("Sending scheduled report: {} to {}", reportName, s.getOperatorId());

                    Map<String, Object> values = Map.of(
                        "reportName", reportName,
                        "reportDate", java.time.LocalDateTime.now().toString(),
                        "rowCount", data.size()
                    );

                    try {
                        notificationService.sendNotification("ScheduledReportTemplate", s.getOperatorId(), values);
                    } catch (Exception e) {
                        log.error("Failed to send scheduled report notification for report {}: {}", reportName, e.getMessage());
                    }
                } catch (Exception e) {
                    log.error("Scheduled report execution failed: {}", e.getMessage());
                }
            });
    }

    private Map<String, Object> loadWidgetData(DashboardWidget widget) {
        return switch (widget) {
            case DashboardWidget.KPIWidget kpi -> Map.of(
                    "type", "KPI", "title", kpi.title(), "value", kpi.value(), "unit", kpi.unit()
            );
            case DashboardWidget.SLAGaugeWidget sla -> {
                // In a real system, we'd query the SLAEngine for aggregated metrics
                // For now, we'll try to use the slaEngine if possible, or return the values from the widget
                log.info("Loading SLA Gauge data for case type: {}", sla.caseTypeId());
                yield Map.of(
                    "type", "SLAGauge", "title", sla.title(),
                    "metPercent", sla.metPercent(), "breachedPercent", sla.breachedPercent(),
                    "caseType", sla.caseTypeId() != null ? sla.caseTypeId() : "All"
                );
            }
            case DashboardWidget.ChartWidget chart -> Map.of(
                    "type", "Chart", "title", chart.title(), "chartType", chart.chartType(),
                    "data", chart.data() != null ? chart.data() : List.of()
            );
            case DashboardWidget.TableWidget table -> Map.of(
                    "type", "Table", "title", table.title(), "columns", table.columns()
            );
            default -> Map.of("type", widget.getClass().getSimpleName(), "title", widget.title());
        };
    }

    private List<Map<String, Object>> mockExecution(ReportDefinition report,
                                                      Map<String, Object> filters,
                                                      int page, int pageSize) {
        List<Map<String, Object>> results = new ArrayList<>();
        int start = page * pageSize;
        int end = Math.min(start + pageSize, 50); // Hardcoded limit for demo purposes

        for (int i = start + 1; i <= end; i++) {
            Map<String, Object> row = new HashMap<>();
            if (report.getColumns() != null) {
                for (ReportColumn col : report.getColumns()) {
                    String val = generateMockValue(col.getName(), i);
                    row.put(col.getName(), val);
                }
            } else {
                row.put("ID", "CASE-" + (5000 + i));
                row.put("Status", "Open");
            }
            results.add(row);
        }
        return results;
    }

    private String generateMockValue(String colName, int i) {
        return switch (colName.toLowerCase()) {
            case "id" -> "CASE-" + (5000 + i);
            case "customer", "customername" -> "Customer " + i;
            case "status" -> i % 2 == 0 ? "Resolved-Completed" : "Open";
            case "amount" -> String.format("%.2f", 1000.0 * i * 1.5);
            case "priority" -> i > 3 ? "High" : "Medium";
            default -> "Value " + i;
        };
    }

    private String escapeCsv(String value) {
        if (value.contains(",") || value.contains("\"") || value.contains("\n")) {
            return "\"" + value.replace("\"", "\"\"") + "\"";
        }
        return value;
    }
}
