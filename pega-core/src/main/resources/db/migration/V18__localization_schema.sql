-- Localization & i18n tables
CREATE TABLE IF NOT EXISTS locale_definitions (
    locale_code VARCHAR(10) PRIMARY KEY,
    display_name VARCHAR(100) NOT NULL,
    direction VARCHAR(3) DEFAULT 'LTR',
    date_format VARCHAR(20) DEFAULT 'MM/dd/yyyy',
    time_format VARCHAR(20) DEFAULT 'HH:mm',
    number_format VARCHAR(20) DEFAULT '#,###.##',
    currency_code VARCHAR(3) DEFAULT 'USD',
    active BOOLEAN DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS field_localizations (
    id BIGSERIAL PRIMARY KEY,
    entity_type VARCHAR(50) NOT NULL,
    entity_id VARCHAR(255) NOT NULL,
    field_name VARCHAR(100) NOT NULL,
    locale_code VARCHAR(10) NOT NULL REFERENCES locale_definitions(locale_code),
    translated_value TEXT NOT NULL,
    UNIQUE(entity_type, entity_id, field_name, locale_code)
);

CREATE TABLE IF NOT EXISTS message_bundles (
    id BIGSERIAL PRIMARY KEY,
    bundle_id VARCHAR(50) NOT NULL,
    message_key VARCHAR(255) NOT NULL,
    locale_code VARCHAR(10) NOT NULL REFERENCES locale_definitions(locale_code),
    translated_value TEXT NOT NULL,
    UNIQUE(bundle_id, message_key, locale_code)
);

CREATE INDEX idx_field_loc_entity ON field_localizations(entity_type, entity_id);
CREATE INDEX idx_field_loc_locale ON field_localizations(locale_code);
CREATE INDEX idx_msg_bundle_key ON message_bundles(bundle_id, message_key);

-- Seed default locales
INSERT INTO locale_definitions (locale_code, display_name, direction, date_format, time_format, number_format, currency_code)
VALUES
    ('en-US', 'English (US)', 'LTR', 'MM/dd/yyyy', 'hh:mm a', '#,###.##', 'USD'),
    ('vi-VN', 'Tiếng Việt', 'LTR', 'dd/MM/yyyy', 'HH:mm', '#.###,##', 'VND')
ON CONFLICT DO NOTHING;
