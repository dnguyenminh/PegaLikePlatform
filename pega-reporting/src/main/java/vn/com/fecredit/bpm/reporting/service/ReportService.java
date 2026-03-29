package vn.com.fecredit.bpm.reporting.service;

import vn.com.fecredit.bpm.reporting.domain.*;
import vn.com.fecredit.bpm.reporting.repository.*;
import vn.com.fecredit.bpm.notification.service.NotificationService;
import vn.com.fecredit.bpm.case_.domain.CaseInstance;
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
    private final vn.com.fecredit.bpm.sla.engine.SLAEngine slaEngine;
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
        
        // Initialize lazy collections before switching threads to avoid LazyInitializationException
        if (report.getColumns() != null) report.getColumns().size();
        if (report.getFilters() != null) report.getFilters().size();

        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
            return executor.submit(() -> {
                return executeDynamicQuery(report, filters, page, pageSize);
            }).get();
        } catch (Exception e) {
            log.error("Report execution failed for {}: {}", reportId, e.getMessage());
            throw new RuntimeException("Error executing report: " + e.getMessage(), e);
        }
    }

    private List<Map<String, Object>> executeDynamicQuery(ReportDefinition report,
                                                           Map<String, Object> runtimeFilters,
                                                           int page, int pageSize) {
        StringBuilder jpql = new StringBuilder("SELECT ");
        List<ReportColumn> columns = report.getColumns();
        if (columns == null || columns.isEmpty()) {
            jpql.append("r ");
        } else {
            for (int i = 0; i < columns.size(); i++) {
                jpql.append("r.").append(columns.get(i).getPropertyPath());
                if (i < columns.size() - 1) jpql.append(", ");
            }
        }

        jpql.append(" FROM CaseInstance r"); // Default to CaseInstance for now

        List<ReportFilter> definitionFilters = report.getFilters();
        boolean hasWhere = false;

        if (definitionFilters != null && !definitionFilters.isEmpty()) {
            jpql.append(" WHERE ");
            hasWhere = true;
            for (int i = 0; i < definitionFilters.size(); i++) {
                ReportFilter f = definitionFilters.get(i);
                jpql.append("r.").append(f.getPropertyPath()).append(" ");
                jpql.append(mapOperator(f.getOperator())).append(" :p").append(i);
                if (i < definitionFilters.size() - 1) jpql.append(" AND ");
            }
        }

        // Add runtime filters if any
        if (runtimeFilters != null && !runtimeFilters.isEmpty()) {
            if (!hasWhere) {
                jpql.append(" WHERE ");
                hasWhere = true;
            } else {
                jpql.append(" AND ");
            }
            int i = 0;
            for (String key : runtimeFilters.keySet()) {
                jpql.append("r.").append(key).append(" = :rt").append(i++);
                if (i < runtimeFilters.size()) jpql.append(" AND ");
            }
        }

        var query = entityManager.createQuery(jpql.toString());
        
        // Set definition filter parameters
        if (definitionFilters != null) {
            for (int i = 0; i < definitionFilters.size(); i++) {
                query.setParameter("p" + i, definitionFilters.get(i).getValue());
            }
        }

        // Set runtime filter parameters
        if (runtimeFilters != null) {
            int i = 0;
            for (Object val : runtimeFilters.values()) {
                query.setParameter("rt" + i++, val);
            }
        }

        query.setFirstResult(page * pageSize);
        query.setMaxResults(pageSize);

        List<?> rawResults = query.getResultList();
        List<Map<String, Object>> mappedResults = new ArrayList<>();

        for (Object result : rawResults) {
            Map<String, Object> row = new LinkedHashMap<>();
            if (columns == null || columns.isEmpty()) {
                 row.put("data", result.toString());
            } else if (columns.size() == 1) {
                row.put(columns.get(0).getName(), result);
            } else {
                Object[] fields = (Object[]) result;
                for (int i = 0; i < columns.size(); i++) {
                    row.put(columns.get(i).getName(), fields[i]);
                }
            }
            mappedResults.add(row);
        }

        return mappedResults;
    }

    private String mapOperator(String operator) {
        return switch (operator != null ? operator.toUpperCase() : "EQUALS") {
            case "EQUALS", "=" -> "=";
            case "NOT_EQUALS", "!=" -> "!=";
            case "GREATER_THAN", ">" -> ">";
            case "LESS_THAN", "<" -> "<";
            case "CONTAINS", "LIKE" -> "LIKE";
            default -> "=";
        };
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
     * Export report as Excel (XLSX-compatible tab-separated format).
     * Uses plain Java (no Apache POI dependency) — generates XML Spreadsheet 2003 format.
     */
    public byte[] exportReportAsExcel(Long reportId) {
        var rows = executeReport(reportId);
        var report = getReport(reportId);

        try (ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
            // XML Spreadsheet 2003 format — opens in Excel without POI dependency
            var sb = new StringBuilder();
            sb.append("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n");
            sb.append("<?mso-application progid=\"Excel.Sheet\"?>\n");
            sb.append("<Workbook xmlns=\"urn:schemas-microsoft-com:office:spreadsheet\"\n");
            sb.append(" xmlns:ss=\"urn:schemas-microsoft-com:office:spreadsheet\">\n");
            sb.append("<Worksheet ss:Name=\"").append(escapeXml(report.getLabel() != null ? report.getLabel() : "Report")).append("\">\n");
            sb.append("<Table>\n");

            if (!rows.isEmpty()) {
                var columns = new ArrayList<>(rows.get(0).keySet());
                // Header row
                sb.append("<Row>");
                for (String col : columns) {
                    sb.append("<Cell><Data ss:Type=\"String\">").append(escapeXml(col)).append("</Data></Cell>");
                }
                sb.append("</Row>\n");
                // Data rows
                for (var row : rows) {
                    sb.append("<Row>");
                    for (String col : columns) {
                        String val = String.valueOf(row.getOrDefault(col, ""));
                        sb.append("<Cell><Data ss:Type=\"String\">").append(escapeXml(val)).append("</Data></Cell>");
                    }
                    sb.append("</Row>\n");
                }
            }

            sb.append("</Table>\n</Worksheet>\n</Workbook>");
            bos.write(sb.toString().getBytes(java.nio.charset.StandardCharsets.UTF_8));
            return bos.toByteArray();
        } catch (Exception e) {
            log.error("Error generating Excel for report {}: {}", reportId, e.getMessage());
            throw new RuntimeException("Failed to export report as Excel", e);
        }
    }

    private String escapeXml(String s) {
        if (s == null) return "";
        return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
                .replace("\"", "&quot;").replace("'", "&apos;");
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
        log.info("Running scheduled reports..");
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
