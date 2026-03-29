package vn.com.fecredit.bpm.ui.dx;

import java.util.Map;

/**
 * DX API submit request with flow action and form data.
 */
public record DXSubmitRequest(
        String flowAction,
        Map<String, Object> formData
) {}
