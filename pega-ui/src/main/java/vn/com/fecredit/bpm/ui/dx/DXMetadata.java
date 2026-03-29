package vn.com.fecredit.bpm.ui.dx;

import java.util.List;

/**
 * DX API metadata describing view layout.
 */
public record DXMetadata(
        String viewName,
        String layout,
        List<DXSection> sections
) {
    public record DXSection(
            String title,
            List<DXField> fields
    ) {}

    public record DXField(
            String propertyRef,
            String label,
            String controlType,
            boolean required,
            boolean readOnly
    ) {}
}
