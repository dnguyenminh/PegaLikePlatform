package vn.com.fecredit.bpm.sla.service;

import vn.com.fecredit.bpm.sla.domain.SLAInstance;

import java.util.UUID;

/**
 * SLA Service — high-level API for SLA lifecycle management.
 * Delegates timer operations to {@link vn.com.fecredit.bpm.sla.engine.SLAInstanceEngine}.
 *
 * <p>Design spec §7: attachSLA, pauseSLA, resumeSLA, checkAndEscalate.
 *
 * @see vn.com.fecredit.bpm.sla.engine.SLAInstanceEngine
 */
public interface SLAService {

    /**
     * Attach an SLA timer to an assignment by SLA rule name.
     * Looks up the SLA definition by name and delegates to the engine.
     *
     * @param assignmentId the assignment UUID
     * @param slaRuleName  the SLA rule definition name
     * @return the created SLAInstance
     */
    SLAInstance attachSLA(UUID assignmentId, String slaRuleName);

    /**
     * Pause all active SLA timers for an assignment (e.g. Case enters Pending state).
     *
     * @param assignmentId the assignment UUID
     */
    void pauseSLA(UUID assignmentId);

    /**
     * Resume all paused SLA timers for an assignment (e.g. Case leaves Pending state).
     *
     * @param assignmentId the assignment UUID
     */
    void resumeSLA(UUID assignmentId);

    /**
     * Check all active SLA instances and escalate if goal/deadline exceeded.
     * Intended to be called periodically by a scheduler.
     */
    void checkAndEscalate();
}
