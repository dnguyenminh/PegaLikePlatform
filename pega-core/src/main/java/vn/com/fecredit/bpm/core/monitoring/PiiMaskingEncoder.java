package vn.com.fecredit.bpm.core.monitoring;

import ch.qos.logback.classic.encoder.PatternLayoutEncoder;
import ch.qos.logback.classic.spi.ILoggingEvent;

import java.util.regex.Pattern;

/**
 * Logback encoder that masks PII patterns (email, phone, SSN) in log output.
 */
public class PiiMaskingEncoder extends PatternLayoutEncoder {

    private static final Pattern EMAIL = Pattern.compile("[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}");
    private static final Pattern PHONE = Pattern.compile("\\b\\d{3}[-.]?\\d{3}[-.]?\\d{4}\\b");
    private static final Pattern SSN = Pattern.compile("\\b\\d{3}-\\d{2}-\\d{4}\\b");

    @Override
    public byte[] encode(ILoggingEvent event) {
        byte[] original = super.encode(event);
        String msg = new String(original);
        msg = EMAIL.matcher(msg).replaceAll("***@***.***");
        msg = PHONE.matcher(msg).replaceAll("***-***-****");
        msg = SSN.matcher(msg).replaceAll("***-**-****");
        return msg.getBytes();
    }
}
