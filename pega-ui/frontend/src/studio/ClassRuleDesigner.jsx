import React, { useState, useEffect } from 'react';
import { 
    Database, 
    Save, 
    Edit3, 
    Lock, 
    Unlock, 
    ChevronDown, 
    Plus, 
    X,
    Trash2,
    Settings,
    Tag,
    List,
    Layout,
    Activity,
    Info,
    Search
} from 'lucide-react';
import './ClassRuleDesigner.css';

const ClassRuleDesigner = ({ ruleName, onClose }) => {
    const [ruleMetadata, setRuleMetadata] = useState({
        ruleset: 'AntiGravity-App',
        version: '01-01-01',
        isLocked: true,
        checkedOut: false,
        server: 'AG-PROD-01',
        type: 'Rule-Obj-Class'
    });

    const [classData, setClassData] = useState({
        name: ruleName || 'Work-PersonalLoan',
        label: '',
        classType: 'CONCRETE',
        isAbstract: false,
        patternInheritance: true,
        directedInheritance: 'Work-',
        isClassGroup: false,
        classGroup: '',
        classCategory: 'Work',
        classUsage: 'Concrete',
        tableName: '',
        historyClass: '',
        keys: [],
        description: '',
        pxCreateOperator: '',
        pxCreateDateTime: '',
        pxUpdateOperator: '',
        pxUpdateDateTime: ''
    });

    const [activeTab, setActiveTab] = useState('DATAMODEL');
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchClassDetails(classData.name);
    }, [classData.name]);

    const fetchClassDetails = async (className) => {
        try {
            const response = await fetch(`http://localhost:8080/api/datamodel/classes`);
            if (response.ok) {
                const allSystemClasses = await response.json();
                const found = allSystemClasses.find(c => c.name === className);
                if (found) {
                    setClassData(found);
                }
            }
        } catch (error) {
            console.error('Error fetching class details:', error);
        }
    };

    const fetchProperties = async (className) => {
        setLoading(true);
        try {
            const response = await fetch(`http://localhost:8080/api/datamodel/classes/${className}/properties`);
            if (response.ok) {
                const data = await response.json();
                setProperties(data);
            } else {
                setProperties([
                    { name: 'pyID', label: 'Case ID', type: 'Text', ruleset: 'PLP', version: '01-01-01' },
                    { name: 'LoanAmount', label: 'Loan Amount', type: 'Integer', ruleset: 'PLP', version: '01-01-01' },
                    { name: 'Customer', label: 'Customer Info', type: 'Page', ruleset: 'PLP', version: '01-01-01' }
                ]);
            }
        } catch (error) {
            console.error('Error fetching properties:', error);
        } finally {
            setLoading(false);
        }
    };

    const getTypeBadgeClass = (type) => {
        switch (type.toLowerCase()) {
            case 'text': return 'badge-text';
            case 'integer': return 'badge-integer';
            case 'page': return 'badge-page';
            case 'page list': return 'badge-pagelist';
            default: return 'badge-default';
        }
    };

    const handleSave = async () => {
        setLoading(true);
        try {
            const response = await fetch('http://localhost:8080/api/datamodel/classes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(classData)
            });
            if (response.ok) {
                alert('Class configuration saved successfully');
            } else {
                alert('Error saving class configuration');
            }
        } catch (error) {
            console.error('Save error:', error);
            alert('Server connection error');
        } finally {
            setLoading(false);
        }
    };

    const RuleHeader = () => (
        <div className="rule-header-enterprise">
            <div className="header-main-row">
                <div className="rule-identity">
                    <div className="rule-type-icon class-icon">
                        <Layout size={18} />
                    </div>
                    <div className="rule-name-wrapper">
                        <div className="rule-primary-info">
                            <h2 className="rule-name">{classData.name}</h2>
                            <span className="save-indicator">Saved</span>
                        </div>
                        <div className="rule-metadata-bar">
                            <span className="id-badge">CLASS</span>
                            <span className={`type-tag ${(classData.classType || 'CONCRETE').toLowerCase()}`}>
                                {classData.classType || 'CONCRETE'}
                            </span>
                            <span className="metadata-tag">{ruleMetadata.ruleset}</span>
                            <span className="metadata-tag">{ruleMetadata.version}</span>
                            <div className="lock-indicator" title={ruleMetadata.isLocked ? "Ruleset is Locked" : "Ruleset is Unlocked"}>
                                {ruleMetadata.isLocked ? <Lock size={12} className="locked" /> : <Unlock size={12} className="unlocked" />}
                            </div>
                            <span className="creator-info">Added by {classData.pxCreateOperator || 'System'}</span>
                        </div>
                    </div>
                </div>

                <div className="header-actions">
                    <div className="action-group">
                        <button className="enterprise-btn tertiary" onClick={onClose}>
                            <X size={16} />
                            <span>Close</span>
                        </button>
                        <button 
                            className="enterprise-btn primary" 
                            title="Save changes"
                            onClick={handleSave}
                            disabled={loading}
                            data-testid="save-button"
                        >
                            <Save size={16} />
                            <span>{loading ? 'Saving...' : 'Save'}</span>
                        </button>
                    </div>
                    <div className="divider-v"></div>
                    <div className="actions-dropdown-wrapper">
                        <button className="enterprise-btn tertiary dropdown-trigger">
                            <span>Actions</span>
                            <ChevronDown size={14} />
                        </button>
                        <div className="enterprise-dropdown-menu">
                            <div className="menu-item"><Info size={14} /> <span>History</span></div>
                            <div className="menu-item"><Tag size={14} /> <span>Save As...</span></div>
                            <div className="menu-divider"></div>
                            <div className="menu-item danger"><Trash2 size={14} /> <span>Delete</span></div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="header-navigation-row">
                <div className="nav-tabs-list">
                    <button className={`nav-tab-item ${activeTab === 'GENERAL' ? 'active' : ''}`} onClick={() => setActiveTab('GENERAL')}>
                        <Info size={14} /> <span>General</span>
                        {activeTab === 'GENERAL' && <div className="active-indicator" />}
                    </button>
                    <button className={`nav-tab-item ${activeTab === 'DATAMODEL' ? 'active' : ''}`} onClick={() => setActiveTab('DATAMODEL')}>
                        <Database size={14} /> <span>Data Model</span>
                        {activeTab === 'DATAMODEL' && <div className="active-indicator" />}
                    </button>
                    <button className={`nav-tab-item ${activeTab === 'PROCESS' ? 'active' : ''}`} onClick={() => setActiveTab('PROCESS')}>
                        <Activity size={14} /> <span>Process</span>
                        {activeTab === 'PROCESS' && <div className="active-indicator" />}
                    </button>
                    <button className={`nav-tab-item ${activeTab === 'SETTINGS' ? 'active' : ''}`} onClick={() => setActiveTab('SETTINGS')}>
                        <Settings size={14} /> <span>Settings</span>
                        {activeTab === 'SETTINGS' && <div className="active-indicator" />}
                    </button>
                </div>
            </div>
        </div>
    );

    const GeneralTab = () => (
        <div className="tab-container animate-in fade-in zoom-in duration-300">
            <div className="designer-grid-3col">
                {/* Left Column: Core Definition */}
                <div className="designer-main-column">
                    <div className="designer-card glass-inset">
                        <h3>Identification</h3>
                        <div className="form-group-row">
                            <div className="form-group flex-2">
                                <label>Class Name</label>
                                <input type="text" value={classData.name} readOnly className="readonly-input" data-testid="class-name-input" />
                            </div>
                            <div className="form-group flex-1">
                                <label>Class Usage</label>
                                <select 
                                    className="premium-select"
                                    value={classData.classUsage || 'Concrete'}
                                    onChange={(e) => setClassData({...classData, classUsage: e.target.value, classType: e.target.value === 'Abstract' ? 'ABSTRACT' : 'CONCRETE'})}
                                >
                                    <option value="Concrete">Concrete</option>
                                    <option value="Abstract">Abstract</option>
                                </select>
                            </div>
                        </div>
                        <div className="form-group-row">
                            <div className="form-group flex-1">
                                <label>Class Category</label>
                                <select 
                                    className="premium-select"
                                    value={classData.classCategory || 'Work'}
                                    onChange={(e) => setClassData({...classData, classCategory: e.target.value})}
                                    data-testid="class-type-select"
                                >
                                    <option value="Work">Category - Work</option>
                                    <option value="Data">Category - Data</option>
                                    <option value="Embed">Category - Embed</option>
                                    <option value="System">Category - System</option>
                                </select>
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Short Description (Label)</label>
                            <input 
                                type="text" 
                                value={classData.label} 
                                onChange={(e) => setClassData({...classData, label: e.target.value})}
                                placeholder="e.g. Loan Processing Case"
                            />
                        </div>
                        <div className="form-group">
                            <label>Full Description</label>
                            <textarea 
                                value={classData.description} 
                                onChange={(e) => setClassData({...classData, description: e.target.value})}
                                placeholder="Provide detailed architectural guidance for this class..."
                                rows={3}
                                data-testid="description-input"
                            />
                        </div>
                    </div>

                    <div className="designer-card glass-inset">
                        <h3>Inheritance</h3>
                        <div className="inheritance-box">
                            <div className="form-group checkbox-group">
                                <label className="lsa-checkbox">
                                    <input 
                                        type="checkbox" 
                                        checked={classData.patternInheritance}
                                        onChange={(e) => setClassData({...classData, patternInheritance: e.target.checked})}
                                    />
                                    <span className="checkbox-label">Find by name first (Pattern Inheritance)</span>
                                </label>
                            </div>
                            <div className="form-group">
                                <label>Parent Class (Directed Inheritance)</label>
                                <div className="search-input-wrapper">
                                    <input 
                                        type="text" 
                                        value={classData.directedInheritance || ''} 
                                        onChange={(e) => setClassData({...classData, directedInheritance: e.target.value})} 
                                        data-testid="inherits-from-input"
                                    />
                                    <Search size={14} className="search-icon" />
                                </div>
                                <p className="field-hint">Defines the explicit fallback if pattern inheritance fails.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Database & metadata */}
                <div className="designer-side-column">
                    <div className="designer-card glass-inset">
                        <h3>Database Mapping</h3>
                        <div className="form-group checkbox-group">
                            <label className="lsa-checkbox">
                                <input 
                                    type="checkbox" 
                                    checked={classData.isClassGroup}
                                    onChange={(e) => setClassData({...classData, isClassGroup: e.target.checked})}
                                />
                                <span className="checkbox-label">is a Class Group?</span>
                            </label>
                        </div>
                        {!classData.isClassGroup ? (
                            <div className="form-group animate-in slide-in-from-top-2">
                                <label>Belongs to Class Group</label>
                                <input 
                                    type="text" 
                                    value={classData.classGroup || ''} 
                                    onChange={(e) => setClassData({...classData, classGroup: e.target.value})}
                                    placeholder="e.g. Work-Loan"
                                />
                            </div>
                        ) : (
                            <div className="form-group animate-in slide-in-from-top-2">
                                <label>Database Table</label>
                                <input 
                                    type="text" 
                                    value={classData.tableName || ''} 
                                    onChange={(e) => setClassData({...classData, tableName: e.target.value})}
                                    placeholder="e.g. pc_work_loan"
                                />
                            </div>
                        )}
                        <div className="form-group">
                            <label>History Class</label>
                            <input 
                                type="text" 
                                value={classData.historyClass || ''} 
                                onChange={(e) => setClassData({...classData, historyClass: e.target.value})}
                                placeholder="e.g. History-Work-Loan"
                            />
                        </div>
                    </div>

                    {classData.classType === 'CONCRETE' && (
                        <div className="designer-card glass-inset">
                            <h3>Primary Keys</h3>
                            <div className="keys-list">
                                {(classData.keys || []).map((key, index) => (
                                    <div key={index} className="key-tag">
                                        <span>.{key}</span>
                                        <button onClick={() => {
                                            const newKeys = [...classData.keys];
                                            newKeys.splice(index, 1);
                                            setClassData({...classData, keys: newKeys});
                                        }}><X size={10} /></button>
                                    </div>
                                ))}
                                <button className="add-key-btn" onClick={() => {
                                    const k = prompt("Enter property name:");
                                    if (k) setClassData({...classData, keys: [...(classData.keys || []), k]});
                                }}>
                                    <Plus size={12} /> Add Key
                                </button>
                            </div>
                        </div>
                    )}

                    <div className="designer-card glass-inset">
                        <h3>LSA Metadata</h3>
                        <div className="metadata-vertical">
                            <div className="meta-row">
                                <span className="m-label">Created By</span>
                                <span className="m-value">{classData.pxCreateOperator || 'Unknown'}</span>
                            </div>
                            <div className="meta-row">
                                <span className="m-label">Created At</span>
                                <span className="m-value">{classData.pxCreateDateTime ? new Date(classData.pxCreateDateTime).toLocaleString() : 'N/A'}</span>
                            </div>
                            <div className="meta-row">
                                <span className="m-label">Updated By</span>
                                <span className="m-value">{classData.pxUpdateOperator || 'Unknown'}</span>
                            </div>
                            <div className="meta-row">
                                <span className="m-label">Updated At</span>
                                <span className="m-value">{classData.pxUpdateDateTime ? new Date(classData.pxUpdateDateTime).toLocaleString() : 'N/A'}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const DataModelTab = () => (
        <div className="tab-container animate-in fade-in duration-300">
            <div className="tab-header-actions">
                <div className="search-bar glass-inset">
                    <Search size={16} />
                    <input type="text" placeholder="Filter properties..." />
                </div>
                <button className="btn-primary neon-btn">
                    <Plus size={16} />
                    <span>Add Property</span>
                </button>
            </div>
            
            <div className="property-grid-container glass">
                <table className="property-grid">
                    <thead>
                        <tr>
                            <th>Property Name</th>
                            <th>Label</th>
                            <th>Type</th>
                            <th>Ruleset:Version</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="5" className="loading-state">Loading model...</td></tr>
                        ) : properties.length > 0 ? (
                            properties.map(prop => (
                                <tr key={prop.name} className="property-row">
                                    <td className="prop-name">.{prop.name}</td>
                                    <td>{prop.label}</td>
                                    <td>
                                        <span className={`type-badge ${getTypeBadgeClass(prop.type)}`}>
                                            {prop.type}
                                        </span>
                                    </td>
                                    <td className="prop-version">{prop.ruleset}:{prop.version}</td>
                                    <td><button className="btn-icon"><Settings size={14} /></button></td>
                                </tr>
                            ))
                        ) : (
                            <tr><td colSpan="5" className="empty-state">No properties defined.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );

    return (
        <div className="class-designer-container" data-testid="class-designer-form">
            <RuleHeader />
            <main className="designer-main-content">
                {activeTab === 'GENERAL' && <GeneralTab />}
                {activeTab === 'DATAMODEL' && <DataModelTab />}
                {activeTab === 'PROCESS' && <div className="tab-placeholder glass">Process flows related to {classData.name} will appear here.</div>}
                {activeTab === 'SETTINGS' && <div className="tab-placeholder glass">Advanced class settings and indexing.</div>}
            </main>
        </div>
    );
};

export default ClassRuleDesigner;
