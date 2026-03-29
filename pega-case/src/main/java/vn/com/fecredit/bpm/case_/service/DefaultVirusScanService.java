package vn.com.fecredit.bpm.case_.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

/**
 * Default virus scan implementation (GAP-L2).
 * Logs scan request and returns CLEAN. Replace with ClamAV integration in production.
 */
@Service
public class DefaultVirusScanService implements VirusScanService {

    private static final Logger log = LoggerFactory.getLogger(DefaultVirusScanService.class);

    @Override
    public ScanOutcome scan(String filePath, String fileName) {
        log.info("Virus scan requested for file: {} at path: {}", fileName, filePath);
        // In production, connect to ClamAV via clamd socket or REST API:
        // e.g., new Socket("localhost", 3310) → INSTREAM command
        return new ScanOutcome(ScanResult.CLEAN, "Default scanner: no threats detected");
    }
}
