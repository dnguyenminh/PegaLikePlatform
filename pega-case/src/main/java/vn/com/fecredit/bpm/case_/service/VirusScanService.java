package vn.com.fecredit.bpm.case_.service;

/**
 * Virus scanning interface (GAP-L2).
 * Default implementation is a no-op pass-through.
 * Replace with ClamAV or similar in production.
 */
public interface VirusScanService {

    enum ScanResult { CLEAN, INFECTED, ERROR }

    record ScanOutcome(ScanResult result, String detail) {}

    ScanOutcome scan(String filePath, String fileName);
}
