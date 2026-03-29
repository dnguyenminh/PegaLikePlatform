package vn.com.fecredit.bpm.core.exception;

/** Circular class inheritance detected. */
public class CircularInheritanceException extends RuntimeException {
    public CircularInheritanceException(String className) {
        super("Circular inheritance detected for class: " + className);
    }
}
