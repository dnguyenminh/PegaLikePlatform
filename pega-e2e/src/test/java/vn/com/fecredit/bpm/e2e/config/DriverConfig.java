package vn.com.fecredit.bpm.e2e.config;

public final class DriverConfig {

    public static final String APP_URL =
        System.getProperty("app.url", "http://localhost:8080");

    public static final String APP_USERNAME =
        System.getProperty("app.username", "admin");

    public static final String APP_PASSWORD =
        System.getProperty("app.password", "password123");

    /** Zustand persist key — phải khớp với authStore.js */
    public static final String AUTH_STORAGE_KEY = "bpm-auth-storage";

    private DriverConfig() {}
}
