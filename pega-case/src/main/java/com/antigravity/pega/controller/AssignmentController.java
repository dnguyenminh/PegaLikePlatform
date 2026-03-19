package com.antigravity.pega.controller;

import com.antigravity.pega.domain.casemanagement.AssignmentEntity;
import com.antigravity.pega.repository.AssignmentRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

/**
 * REST API cho Assignment — worklist và workbasket với filter theo status, priority, deadline.
 * Tương đương Pega's Assignment API.
 */
@RestController
@RequestMapping("/api/v1/assignments")
@CrossOrigin(origins = "*")
public class AssignmentController {

    private final AssignmentRepository assignmentRepository;

    public AssignmentController(AssignmentRepository assignmentRepository) {
        this.assignmentRepository = assignmentRepository;
    }

    /**
     * Lấy danh sách assignment của một operator (worklist).
     * Hỗ trợ filter theo status và priority.
     *
     * @param operatorId ID của operator
     * @param status     filter theo trạng thái (mặc định: Open)
     * @param priority   filter theo mức ưu tiên (tùy chọn)
     */
    @GetMapping("/worklist/{operatorId}")
    public ResponseEntity<List<AssignmentEntity>> getWorklist(
            @PathVariable String operatorId,
            @RequestParam(defaultValue = "Open") String status,
            @RequestParam(required = false) Integer priority) {

        List<AssignmentEntity> assignments =
                assignmentRepository.findByAssignedToAndStatus(operatorId, status);

        // Filter theo priority nếu được chỉ định
        if (priority != null) {
            assignments = assignments.stream()
                    .filter(a -> a.getPriority() == priority)
                    .collect(Collectors.toList());
        }

        return ResponseEntity.ok(assignments);
    }

    /**
     * Lấy danh sách assignment trong một workbasket (queue).
     * Hỗ trợ filter theo status và priority.
     *
     * @param queueId  ID của workbasket/queue
     * @param status   filter theo trạng thái (mặc định: Open)
     * @param priority filter theo mức ưu tiên (tùy chọn)
     */
    @GetMapping("/workbasket/{queueId}")
    public ResponseEntity<List<AssignmentEntity>> getWorkbasket(
            @PathVariable String queueId,
            @RequestParam(defaultValue = "Open") String status,
            @RequestParam(required = false) Integer priority) {

        List<AssignmentEntity> assignments =
                assignmentRepository.findByWorkQueueAndStatus(queueId, status);

        // Filter theo priority nếu được chỉ định
        if (priority != null) {
            assignments = assignments.stream()
                    .filter(a -> a.getPriority() == priority)
                    .collect(Collectors.toList());
        }

        return ResponseEntity.ok(assignments);
    }

    /**
     * Lấy chi tiết một assignment theo ID.
     */
    @GetMapping("/{assignmentId}")
    public ResponseEntity<AssignmentEntity> getAssignment(@PathVariable String assignmentId) {
        return assignmentRepository.findByAssignmentId(assignmentId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
