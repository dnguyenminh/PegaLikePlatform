package vn.com.fecredit.bpm.integration.service;

/**
 * Exception thrown when mapping or parsing operations fail.
 */
public class MappingException extends RuntimeException {

    public MappingException(String message) {
        super(message);
    }

    public MappingException(String message, Throwable cause) {
        super(message, cause);
    }
}
