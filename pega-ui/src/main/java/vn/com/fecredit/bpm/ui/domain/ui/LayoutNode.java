package vn.com.fecredit.bpm.ui.domain.ui;

import java.util.List;
import java.util.Map;

/**
 * Sealed interface for UI layout nodes — Constellation DX layout types.
 */
public sealed interface LayoutNode
        permits LayoutNode.GridLayout,
                LayoutNode.ColumnLayout,
                LayoutNode.TabLayout,
                LayoutNode.RepeatLayout,
                LayoutNode.DynamicContainerLayout {

    /** Grid layout with configurable columns */
    record GridLayout(
            int columns,
            String gap,
            List<FieldOrSection> children
    ) implements LayoutNode {}

    /** Column layout (vertical stack) */
    record ColumnLayout(
            String width,
            List<FieldOrSection> children
    ) implements LayoutNode {}

    /** Tab layout with named tabs */
    record TabLayout(
            List<Tab> tabs
    ) implements LayoutNode {
        record Tab(String label, String id, List<FieldOrSection> children) {}
    }

    /** Repeat layout for PAGE_LIST rendering */
    record RepeatLayout(
            String pageListProperty,
            String itemClass,
            List<FieldOrSection> itemTemplate,
            boolean allowAdd,
            boolean allowDelete
    ) implements LayoutNode {}

    /** Dynamic container — content resolved at runtime */
    record DynamicContainerLayout(
            String sectionName,
            String className,
            Map<String, Object> parameters
    ) implements LayoutNode {}
}
