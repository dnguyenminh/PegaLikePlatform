package vn.com.fecredit.bpm.ui.dx;

import java.util.List;
import java.util.Map;

/**
 * Constellation DX API view response combining metadata + data + actions.
 */
public record DXViewResponse(
        DXMetadata metadata,
        Map<String, Object> data,
        List<DXAction> actions
) {}
