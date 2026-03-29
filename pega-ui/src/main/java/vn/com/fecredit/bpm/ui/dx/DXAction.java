package vn.com.fecredit.bpm.ui.dx;

/**
 * DX API action available on a view.
 */
public record DXAction(
        String id,
        String label,
        String type,
        String flowAction
) {}
