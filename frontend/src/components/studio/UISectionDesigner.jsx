import React, { useState, useEffect } from 'react';
import './UISectionDesigner.css';

const UI_CONTROLS = [
    { type: 'Input', icon: '⌨️', label: 'Text Input', defaultProps: { placeholder: 'Enter value...', mapping: '.PropertyName' } },
    { type: 'Dropdown', icon: '🔽', label: 'Dropdown', defaultProps: { options: 'Option 1, Option 2', mapping: '.PropertyName' } },
    { type: 'Date', icon: '📅', label: 'Date Picker', defaultProps: { mapping: '.DateProperty' } },
    { type: 'Checkbox', icon: '✔️', label: 'Checkbox', defaultProps: { label: 'Active?', mapping: '.IsActive' } },
    { type: 'TextArea', icon: '📝', label: 'Text Area', defaultProps: { rows: 3, mapping: '.Comments' } },
    { type: 'Button', icon: '🔳', label: 'Button', defaultProps: { text: 'Submit', action: 'Save' } }
];

const UISectionDesigner = ({ ruleName = "NewUISection" }) => {
    const [layout, setLayout] = useState([]);
    const [selectedId, setSelectedId] = useState(null);
    const [isSaving, setIsSaving] = useState(false);
    const [metadata, setMetadata] = useState({
        appName: 'AntiGravity',
        className: 'Work-Case',
        ruleset: 'AntiGravity:01-01-01'
    });

    useEffect(() => {
        fetchSection();
    }, [ruleName]);

    const fetchSection = async () => {
        try {
            const response = await fetch(`http://localhost:8080/api/ui-sections/${ruleName}`);
            if (response.ok) {
                const data = await response.json();
                setLayout(JSON.parse(data.content));
            }
        } catch (error) {
            console.error("Error fetching section:", error);
        }
    };

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const sectionData = {
                name: ruleName,
                content: JSON.stringify(layout),
                className: metadata.className,
                ruleset: metadata.ruleset,
                version: '01-01-01',
                app: metadata.appName,
                updatedBy: 'Admin'
            };

            const response = await fetch('http://localhost:8080/api/ui-sections', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(sectionData)
            });

            if (response.ok) {
                alert("Section saved successfully!");
            }
        } catch (error) {
            console.error("Error saving section:", error);
            alert("Failed to save section.");
        } finally {
            setIsSaving(false);
        }
    };

    const onDragStart = (e, control) => {
        e.dataTransfer.setData('controlType', control.type);
    };

    const onDrop = (e) => {
        e.preventDefault();
        const type = e.dataTransfer.getData('controlType');
        const control = UI_CONTROLS.find(c => c.type === type);
        
        if (control) {
            const newItem = {
                id: Date.now(),
                type: control.type,
                label: control.label,
                width: '100%',
                ...control.defaultProps
            };
            setLayout([...layout, newItem]);
            setSelectedId(newItem.id);
        }
    };

    const updateItem = (id, updates) => {
        setLayout(layout.map(item => item.id === id ? { ...item, ...updates } : item));
    };

    const removeItem = (id) => {
        setLayout(layout.filter(item => item.id !== id));
        if (selectedId === id) setSelectedId(null);
    };

    const selectedItem = layout.find(item => item.id === selectedId);

    return (
        <div className="ui-designer-container">
            <header className="designer-header">
                <div className="rule-info">
                    <span className="rule-type-badge ui">UI SECTION</span>
                    <h2>{ruleName}</h2>
                    <span className="version-info">{metadata.ruleset}</span>
                </div>
                <div className="designer-actions">
                    <button className="btn-secondary">Preview</button>
                    <button 
                        className="btn-primary" 
                        onClick={handleSave}
                        disabled={isSaving}
                    >
                        {isSaving ? 'Saving...' : 'Save'}
                    </button>
                </div>
            </header>

            <div className="activity-tabs">
                <button className="tab active">Design</button>
                <button className="tab">Parameters</button>
                <button className="tab">Responsive Settings</button>
            </div>

            <div className="designer-workspace">
                <aside className="palette-sidebar glass">
                    <h3>Controls</h3>
                    <div className="palette-grid">
                        {UI_CONTROLS.map(control => (
                            <div 
                                key={control.type} 
                                className="palette-item"
                                draggable
                                onDragStart={(e) => onDragStart(e, control)}
                            >
                                <span className="ctrl-icon">{control.icon}</span>
                                <span>{control.label}</span>
                            </div>
                        ))}
                    </div>

                    <div className="palette-footer">
                        <p className="hint">Drag and drop controls onto the canvas</p>
                    </div>
                </aside>

                <main className="canvas-area" onDragOver={(e) => e.preventDefault()} onDrop={onDrop}>
                    <div className="canvas-header">
                        <div className="device-selectors">
                            <span>📱</span>
                            <span className="active">💻</span>
                            <span>🖥️</span>
                        </div>
                    </div>
                    
                    <div className="canvas-surface glass">
                        <div className="canvas-grid">
                            {layout.length === 0 && (
                                <div className="empty-canvas-msg">
                                    <div className="icon">🎨</div>
                                    <p>Canvas is empty. Drag a control here to start designing.</p>
                                </div>
                            )}
                            {layout.map(item => (
                                <div 
                                    key={item.id} 
                                    className={`canvas-item ${selectedId === item.id ? 'selected' : ''}`} 
                                    style={{ width: item.width }}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedId(item.id);
                                    }}
                                >
                                    <label>{item.label}</label>
                                    <div className={`mock-control ${item.type.toLowerCase()}`}>
                                        {item.type === 'TextArea' ? '...' : 
                                         item.type === 'Button' ? item.text : 
                                         item.mapping || '...'}
                                    </div>
                                    <div className="item-actions">
                                        <button className="btn-icon" onClick={() => removeItem(item.id)}>🗑️</button>
                                    </div>
                                </div>
                            ))}
                            <div className="canvas-dropzone">
                                <span>+ Drop Control Here</span>
                            </div>
                        </div>
                    </div>
                </main>

                <aside className="properties-sidebar glass">
                    <h3>Properties</h3>
                    {selectedItem ? (
                        <div className="properties-form">
                            <div className="prop-group">
                                <label>Label</label>
                                <input 
                                    type="text" 
                                    value={selectedItem.label} 
                                    onChange={(e) => updateItem(selectedItem.id, { label: e.target.value })}
                                    className="prop-input" 
                                />
                            </div>
                            <div className="prop-group">
                                <label>Property Mapping</label>
                                <input 
                                    type="text" 
                                    value={selectedItem.mapping || ''} 
                                    onChange={(e) => updateItem(selectedItem.id, { mapping: e.target.value })}
                                    className="prop-input" 
                                />
                            </div>
                            <div className="prop-group">
                                <label>Width</label>
                                <select 
                                    className="prop-select"
                                    value={selectedItem.width}
                                    onChange={(e) => updateItem(selectedItem.id, { width: e.target.value })}
                                >
                                    <option value="25%">25%</option>
                                    <option value="50%">50%</option>
                                    <option value="75%">75%</option>
                                    <option value="100%">100%</option>
                                </select>
                            </div>
                            
                            {selectedItem.type === 'Button' && (
                                <div className="prop-group">
                                    <label>Button Text</label>
                                    <input 
                                        type="text" 
                                        value={selectedItem.text} 
                                        onChange={(e) => updateItem(selectedItem.id, { text: e.target.value })}
                                        className="prop-input" 
                                    />
                                </div>
                            )}

                            <div className="prop-group">
                                <label>Visibility</label>
                                <select className="prop-select">
                                    <option>Always</option>
                                    <option>Condition (Expression)</option>
                                </select>
                            </div>
                        </div>
                    ) : (
                        <div className="no-selection">
                            <p>Select a control to edit its properties</p>
                        </div>
                    )}
                </aside>
            </div>
        </div>
    );
};

export default UISectionDesigner;
