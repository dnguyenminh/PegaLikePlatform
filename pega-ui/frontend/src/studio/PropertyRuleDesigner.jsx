import React, { useState, useEffect } from 'react';
import { 
    Database, 
    Save, 
    X,
    Settings,
    Info,
    Search,
    Code,
    Activity,
    Lock,
    Unlock,
    ChevronDown
} from 'lucide-react';
import './ClassRuleDesigner.css'; // Reuse common designer styles

const PropertyRuleDesigner = ({ property, className, onClose, onSave }) => {
    const [propData, setPropData] = useState({
        name: property?.name || '',
        label: property?.label || '',
        type: property?.type || 'Text',
        pageClass: property?.pageClass || '',
        control: property?.control || 'pxTextInput',
        ruleset: property?.ruleset || 'AntiGravity-App',
        version: property?.version || '01-01-01',
        description: property?.description || '',
        validateRule: property?.validateRule || '',
        calculationExpr: property?.calculationExpr || ''
    });

    const types = ['Text', 'Integer', 'Decimal', 'Boolean', 'DateTime', 'Page', 'Page List', 'Page Group'];
    const controls = ['pxTextInput', 'pxInteger', 'pxDateTime', 'pxDropdown', 'pxCheckbox', 'pxTextArea'];

    const handleSave = () => {
        if (onSave) onSave(propData);
        alert('Property saved successfully (simulation)');
    };

    return (
        <div className="class-designer-container property-designer-overlay animate-in fade-in zoom-in duration-300" data-testid="property-designer-form">
            <div className="rule-header-enterprise">
                <div className="header-main-row">
                    <div className="rule-identity">
                        <div className="rule-type-icon property-icon">
                            <Tag size={18} />
                        </div>
                        <div className="rule-name-wrapper">
                            <div className="rule-primary-info">
                                <h2 className="rule-name">{propData.name || 'New Property'}</h2>
                                <span className="save-indicator">Draft</span>
                            </div>
                            <div className="rule-metadata-bar">
                                <span className="id-badge">PROPERTY</span>
                                <span className={`type-tag ${propData.type.toLowerCase().replace(' ', '-')}`}>
                                    {propData.type}
                                </span>
                                <span className="metadata-tag">{propData.ruleset}</span>
                                <span className="metadata-tag">{propData.version}</span>
                            </div>
                        </div>
                    </div>

                    <div className="header-actions">
                        <button className="enterprise-btn tertiary" onClick={onClose}>
                            <X size={16} />
                            <span>Close</span>
                        </button>
                        <button className="enterprise-btn primary" onClick={handleSave} data-testid="save-button">
                            <Save size={16} />
                            <span>Save</span>
                        </button>
                    </div>
                </div>
            </div>

            <main className="designer-main-content">
                <div className="tab-container">
                    <div className="designer-grid-3col">
                        <div className="designer-main-column">
                            <div className="designer-card glass-inset">
                                <h3>General</h3>
                                <div className="form-group">
                                    <label>Property Name</label>
                                    <input 
                                        type="text" 
                                        value={propData.name} 
                                        onChange={(e) => setPropData({...propData, name: e.target.value})}
                                        placeholder="e.g. LoanAmount"
                                        data-testid="property-name-input"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Short Description (Label)</label>
                                    <input 
                                        type="text" 
                                        value={propData.label} 
                                        onChange={(e) => setPropData({...propData, label: e.target.value})}
                                        placeholder="e.g. Loan Amount"
                                    />
                                </div>
                                <div className="form-group-row">
                                    <div className="form-group flex-1">
                                        <label>Property Type</label>
                                        <select 
                                            className="premium-select"
                                            value={propData.type}
                                            onChange={(e) => setPropData({...propData, type: e.target.value})}
                                            data-testid="property-type-select"
                                        >
                                            {types.map(t => <option key={t} value={t}>{t}</option>)}
                                        </select>
                                    </div>
                                    {propData.type.startsWith('Page') && (
                                        <div className="form-group flex-1 animate-in slide-in-from-right-2">
                                            <label>Page Class</label>
                                            <div className="search-input-wrapper">
                                                <input 
                                                    type="text" 
                                                    value={propData.pageClass}
                                                    onChange={(e) => setPropData({...propData, pageClass: e.target.value})}
                                                    placeholder="e.g. Data-Customer"
                                                />
                                                <Search size={14} className="search-icon" />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="designer-card glass-inset">
                                <h3>Advanced Logic</h3>
                                <div className="form-group">
                                    <label>Validate Rule</label>
                                    <div className="search-input-wrapper">
                                        <input 
                                            type="text" 
                                            value={propData.validateRule}
                                            onChange={(e) => setPropData({...propData, validateRule: e.target.value})}
                                            placeholder="Search validate rules..."
                                        />
                                        <Search size={14} className="search-icon" />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Calculation / Expression (Declare Expression)</label>
                                    <div className="code-editor-sim glass-inset">
                                        <Code size={14} className="editor-icon" />
                                        <textarea 
                                            value={propData.calculationExpr}
                                            onChange={(e) => setPropData({...propData, calculationExpr: e.target.value})}
                                            placeholder="e.g. .Principal + .Interest"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="designer-side-column">
                            <div className="designer-card glass-inset">
                                <h3>Control (UI)</h3>
                                <div className="form-group">
                                    <label>UI Control</label>
                                    <select 
                                        className="premium-select"
                                        value={propData.control}
                                        onChange={(e) => setPropData({...propData, control: e.target.value})}
                                    >
                                        {controls.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                                <p className="field-hint">Defines how this property is rendered in Constellation forms.</p>
                            </div>

                            <div className="designer-card glass-inset">
                                <h3>Audit & Metadata</h3>
                                <div className="metadata-vertical">
                                    <div className="meta-row">
                                        <span className="m-label">Applied to</span>
                                        <span className="m-value">{className}</span>
                                    </div>
                                    <div className="meta-row">
                                        <span className="m-label">Ruleset</span>
                                        <span className="m-value">{propData.ruleset}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

// Internal Tag icon for header
const Tag = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
        <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
);

export default PropertyRuleDesigner;
