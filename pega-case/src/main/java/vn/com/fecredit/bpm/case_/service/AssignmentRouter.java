package vn.com.fecredit.bpm.case_.service;

import vn.com.fecredit.bpm.case_.domain.Assignment;

/**
 * Sealed interface for assignment routing strategies.
 * Determines how an assignment is routed to an operator or work queue.
 */
public sealed interface AssignmentRouter
        permits AssignmentRouter.ToWorklist,
                AssignmentRouter.ToWorkbasket,
                AssignmentRouter.ToSkilledGroup,
                AssignmentRouter.RoundRobin {

    void route(Assignment assignment);

    /**
     * Route directly to a specific operator's worklist.
     */
    record ToWorklist(String operatorId) implements AssignmentRouter {
        @Override
        public void route(Assignment assignment) {
            assignment.setAssignedTo(operatorId);
        }
    }

    /**
     * Route to a shared work queue (workbasket).
     */
    record ToWorkbasket(String queueName) implements AssignmentRouter {
        @Override
        public void route(Assignment assignment) {
            assignment.setWorkQueue(queueName);
        }
    }

    /**
     * Route to a skilled group — assigns to queue with skill tag.
     */
    record ToSkilledGroup(String skillName, String queueName) implements AssignmentRouter {
        @Override
        public void route(Assignment assignment) {
            assignment.setWorkQueue(queueName);
        }
    }

    /**
     * Round-robin across a list of operators.
     */
    record RoundRobin(java.util.List<String> operators) implements AssignmentRouter {
        private static final java.util.concurrent.atomic.AtomicInteger counter =
                new java.util.concurrent.atomic.AtomicInteger(0);

        @Override
        public void route(Assignment assignment) {
            if (operators == null || operators.isEmpty()) {
                throw new IllegalStateException("RoundRobin requires at least one operator");
            }
            int idx = Math.abs(counter.getAndIncrement() % operators.size());
            assignment.setAssignedTo(operators.get(idx));
        }
    }
}
