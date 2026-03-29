package vn.com.fecredit.bpm.sla.dto;

public record SLAPerformanceItem(
    String caseType,
    long withinSLA,
    long breached
) {}
