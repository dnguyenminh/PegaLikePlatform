package vn.com.fecredit.bpm.sla.dto;

public record CaseSLAMetrics(
    long totalActiveCases,
    double withinSLAPercentage,
    long slaBreachedCount,
    String avgResolutionTime,
    java.util.List<CaseAttentionItem> casesNeedingAttention,
    java.util.List<SLAPerformanceItem> slaPerformanceByType
) {}
