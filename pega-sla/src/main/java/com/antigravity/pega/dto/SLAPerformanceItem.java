package com.antigravity.pega.dto;

public record SLAPerformanceItem(
    String caseType,
    long withinSLA,
    long breached
) {}
