package com.antigravity.pega.dto;

public record CaseAttentionItem(
    String caseId,
    String subject,
    String priority,
    String slaDeadline,
    int urgencyScore
) {}
