package vn.com.fecredit.bpm.case_.service;

import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Case Locking Service (GAP-013).
 * Supports optimistic (version-based) and pessimistic (exclusive lock) strategies.
 */
@Service
public class CaseLockingService {

    public enum LockType { OPTIMISTIC, PESSIMISTIC }

    public record CaseLock(
            String caseId,
            String lockedBy,
            LockType lockType,
            Instant lockedAt,
            Instant expiresAt
    ) {}

    private final Map<String, CaseLock> activeLocks = new ConcurrentHashMap<>();

    /**
     * Acquire a pessimistic lock on a case.
     * @return the lock if acquired, empty if already locked by another user
     */
    public Optional<CaseLock> acquireLock(String caseId, String operatorId) {
        return Optional.ofNullable(activeLocks.compute(caseId, (key, existing) -> {
            if (existing != null && !existing.lockedBy().equals(operatorId)
                    && existing.expiresAt().isAfter(Instant.now())) {
                return existing; // Already locked by someone else
            }
            return new CaseLock(caseId, operatorId, LockType.PESSIMISTIC,
                    Instant.now(), Instant.now().plusSeconds(300));
        })).filter(lock -> lock.lockedBy().equals(operatorId));
    }

    /**
     * Release a lock on a case.
     */
    public void releaseLock(String caseId, String operatorId) {
        activeLocks.computeIfPresent(caseId, (key, lock) ->
                lock.lockedBy().equals(operatorId) ? null : lock);
    }

    /**
     * Check if a case is locked.
     */
    public Optional<CaseLock> getLock(String caseId) {
        CaseLock lock = activeLocks.get(caseId);
        if (lock != null && lock.expiresAt().isBefore(Instant.now())) {
            activeLocks.remove(caseId);
            return Optional.empty();
        }
        return Optional.ofNullable(lock);
    }

    /**
     * Check optimistic lock via version comparison.
     */
    public boolean checkOptimisticLock(String caseId, long expectedVersion, long actualVersion) {
        return expectedVersion == actualVersion;
    }
}
