package com.antigravity.pega.domain;

import java.time.LocalDateTime;
import java.util.List;

public record Case(
    String id,
    String subject,
    String status,
    String priority,
    String stage,
    int urgency,
    String assignedTo,
    LocalDateTime createdDate,
    List<String> history
) {}
