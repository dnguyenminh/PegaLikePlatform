package com.antigravity.pega.service;

import com.antigravity.pega.domain.AgentTraceEntity;
import com.antigravity.pega.repository.AgentTraceRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class AgentTracer {

    private final AgentTraceRepository traceRepository;

    public void recordTrace(AgentTraceEntity trace) {
        log.info("Recording trace for agent {}: action={}", trace.getAgent().getId(), trace.getAction());
        traceRepository.save(trace);
    }

    public List<AgentTraceEntity> getExecutionTraces(Long executionId) {
        return traceRepository.findByExecutionIdOrderByTimestampAsc(executionId);
    }
}
