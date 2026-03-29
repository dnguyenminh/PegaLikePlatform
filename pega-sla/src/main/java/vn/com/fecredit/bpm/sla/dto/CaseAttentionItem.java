package vn.com.fecredit.bpm.sla.dto;

public record CaseAttentionItem(
    String caseId,
    String subject,
    String priority,
    String slaDeadline,
    int urgencyScore
) {}
