package vn.com.fecredit.bpm.ui.domain.ui;

import java.util.List;
import java.util.Map;

/**
 * Sealed interface for 9 field component types in Constellation DX.
 */
public sealed interface FieldComponent
        permits FieldComponent.TextField,
                FieldComponent.DropdownField,
                FieldComponent.DatePickerField,
                FieldComponent.AutocompleteField,
                FieldComponent.CheckboxField,
                FieldComponent.RadioGroupField,
                FieldComponent.CurrencyField,
                FieldComponent.FileUploadField,
                FieldComponent.RichTextField {

    record TextField(String propertyPath, String label, int maxLength, String placeholder,
                     boolean required, boolean readOnly) implements FieldComponent {}

    record DropdownField(String propertyPath, String label, String dataPage,
                         String valueProperty, String displayProperty,
                         boolean required) implements FieldComponent {}

    record DatePickerField(String propertyPath, String label, String minDate,
                           String maxDate, boolean required) implements FieldComponent {}

    record AutocompleteField(String propertyPath, String label, String dataPage,
                             String searchProperty, boolean required) implements FieldComponent {}

    record CheckboxField(String propertyPath, String label, String trueValue,
                         String falseValue) implements FieldComponent {}

    record RadioGroupField(String propertyPath, String label,
                           List<Map<String, String>> options, boolean required) implements FieldComponent {}

    record CurrencyField(String propertyPath, String label, String currencyCode,
                         int decimalPlaces, boolean required) implements FieldComponent {}

    record FileUploadField(String propertyPath, String label, List<String> allowedTypes,
                           long maxSizeBytes, boolean multiple) implements FieldComponent {}

    record RichTextField(String propertyPath, String label, int maxLength,
                         boolean required) implements FieldComponent {}
}
