import React, { useState } from 'react';
import { 
    Clock, 
    Zap, 
    Bell, 
    ArrowRight, 
    Save, 
    Edit3, 
    Lock, 
    Unlock, 
    ChevronDown, 
    Plus, 
    Trash2,
    Calendar,
    AlertCircle,
    UserPlus,
    Send,
    Database,
    Search,
    Settings,
    Tag,
    X as CloseIcon
} from 'lucide-react';
import './SLADesigner.css';

const SLADesigner = ({ ruleName }) => {
    const [ruleMetadata, setRuleMetadata] = useState({
        ruleset: 'AntiGravity-Core',
        version: '01-01-01',
        isLocked: true,
        checkedOut: false,
        server: 'AG-PROD-01'
    });

    const [slaData, setSlaData] = useState({
        name: ruleName || 'StandardSLA',
        goal: { 
            useAbsolute: false,
            days: 0, hours: 2, mins: 0, 
            absoluteProp: '.ApprovalDate',
            urgency: 10, 
            actions: [{ id: 1, type: 'NOTIFY', to: 'Manager', message: 'Goal deadline approaching' }] 
        },
        deadline: { 
            useAbsolute: false,
            days: 0, hours: 8, mins: 0, 
            absoluteProp: '',
            urgency: 20, 
            actions: [{ id: 2, type: 'TRANSFER', to: 'EscalationQueue', message: 'Deadline missed' }] 
        },
        passedDeadline: { 
            useAbsolute: false,
            days: 0, hours: 4, mins: 0, 
            absoluteProp: '',
            urgency: 5, 
            limit: 3, 
            actions: [{ id: 3, type: 'NOTIFY', to: 'Customer', message: 'Working on your case' }] 
        }
    });

    const [showActionModal, setShowActionModal] = useState(null); // { section: 'goal' | 'deadline' | 'passedDeadline' }
    const [activeTab, setActiveTab] = useState('CONFIG');

    const RuleHeader = () => (
        <div className="rule-header-enterprise">
            <div className="header-main-row">
                <div className="rule-identity">
                    <div className="rule-type-icon">
                        <Zap size={18} />
                    </div>
                    <div className="rule-name-wrapper">
                        <div className="rule-primary-info">
                            <h2 className="rule-name">{slaData.name}</h2>
                            <span className="save-indicator">Saved</span>
                        </div>
                        <div className="rule-metadata-bar">
                            <span className="id-badge">SLA</span>
                            <span className="metadata-tag">{ruleMetadata.ruleset}</span>
                            <span className="metadata-tag">{ruleMetadata.version}</span>
                            <div className="lock-indicator" title={ruleMetadata.isLocked ? "Ruleset is Locked" : "Ruleset is Unlocked"}>
                                {ruleMetadata.isLocked ? <Lock size={12} className="locked" /> : <Unlock size={12} className="unlocked" />}
                            </div>
                            <span className="server-id">{ruleMetadata.server}</span>
                        </div>
                    </div>
                </div>

                <div className="header-actions">
                    <div className="action-group">
                        <button 
                            className={`enterprise-btn secondary ${ruleMetadata.checkedOut ? 'active' : ''}`} 
                            onClick={() => setRuleMetadata({...ruleMetadata, checkedOut: !ruleMetadata.checkedOut})}
                        >
                            <Edit3 size={16} />
                            <span>{ruleMetadata.checkedOut ? 'Discard Edit' : 'Private Edit'}</span>
                        </button>
                        <button className="enterprise-btn primary" title="Save changes">
                            <Save size={16} />
                            <span>Save</span>
                        </button>
                    </div>
                    <div className="divider-v"></div>
                    <div className="actions-dropdown-wrapper">
                        <button className="enterprise-btn tertiary dropdown-trigger">
                            <span>Actions</span>
                            <ChevronDown size={14} />
                        </button>
                        <div className="enterprise-dropdown-menu">
                            <div className="menu-item">
                                <Clock size={14} /> <span>History</span>
                            </div>
                            <div className="menu-item">
                                <Tag size={14} /> <span>Save As...</span>
                            </div>
                            <div className="menu-divider"></div>
                            <div className="menu-item danger">
                                <Trash2 size={14} /> <span>Delete</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="header-navigation-row">
                <div className="nav-tabs-list">
                    <button 
                        className={`nav-tab-item ${activeTab === 'CONFIG' ? 'active' : ''}`}
                        onClick={() => setActiveTab('CONFIG')}
                    >
                        <Zap size={14} />
                        <span>Configuration</span>
                        {activeTab === 'CONFIG' && <div className="active-indicator" />}
                    </button>
                    <button 
                        className={`nav-tab-item ${activeTab === 'SETTINGS' ? 'active' : ''}`}
                        onClick={() => setActiveTab('SETTINGS')}
                    >
                        <Settings size={14} />
                        <span>Settings</span>
                        {activeTab === 'SETTINGS' && <div className="active-indicator" />}
                    </button>
                </div>
            </div>
        </div>
    );

    const TimeInputToggle = ({ section, config }) => {
        const isParam = config.absoluteProp?.startsWith('param.');
        const isProp = config.absoluteProp?.startsWith('.');

        return (
            <div className="calculation-toggle-container">
                <div className="toggle-group glass-inset">
                    <button 
                        className={`toggle-btn ${!config.useAbsolute ? 'active' : ''}`}
                        onClick={() => updateSlaSection(section, { useAbsolute: false })}
                    >
                        Relative
                    </button>
                    <button 
                        className={`toggle-btn ${config.useAbsolute ? 'active' : ''}`}
                        onClick={() => updateSlaSection(section, { useAbsolute: true })}
                    >
                        Absolute
                    </button>
                </div>
                {!config.useAbsolute ? (
                    <div className="time-inputs animate-in fade-in zoom-in duration-300">
                        <div className="field">
                            <input type="number" value={config.days} onChange={(e) => updateSlaSection(section, { days: e.target.value })} min="0" />
                            <span>Days</span>
                        </div>
                        <div className="field">
                            <input type="number" value={config.hours} onChange={(e) => updateSlaSection(section, { hours: e.target.value })} min="0" max="23" />
                            <span>Hrs</span>
                        </div>
                        <div className="field">
                            <input type="number" value={config.mins} onChange={(e) => updateSlaSection(section, { mins: e.target.value })} min="0" max="59" />
                            <span>Mins</span>
                        </div>
                    </div>
                ) : (
                    <div className="absolute-input animate-in fade-in slide-in-from-left duration-300">
                        <div className="source-indicators">
                            <span className={`indicator ${isProp ? 'active' : ''}`}>Property</span>
                            <span className={`indicator ${isParam ? 'active' : ''}`}>Parameter</span>
                        </div>
                        <div className="search-input-wrapper">
                            <input 
                                type="text" 
                                placeholder=".DateProperty or param.Value" 
                                value={config.absoluteProp}
                                onChange={(e) => updateSlaSection(section, { absoluteProp: e.target.value })}
                            />
                            <Database size={14} className="search-icon" />
                        </div>
                    </div>
                )}
            </div>
        );
    };

    const updateSlaSection = (section, updates) => {
        setSlaData(prev => ({
            ...prev,
            [section]: { ...prev[section], ...updates }
        }));
    };

    const addAction = (section) => {
        const newAction = { 
            id: Date.now(), 
            type: 'NOTIFY', 
            to: 'Manager', 
            message: 'Default notification' 
        };
        updateSlaSection(section, { 
            actions: [...slaData[section].actions, newAction] 
        });
    };

    const removeAction = (section, actionId) => {
        updateSlaSection(section, { 
            actions: slaData[section].actions.filter(a => a.id !== actionId) 
        });
    };

    const SettingsTab = () => (
        <div className="settings-tab-content animate-in fade-in zoom-in duration-300">
            <div className="settings-grid">
                <div className="settings-card card-glass highlight-border">
                    <h5>Rule Inventory</h5>
                    <div className="prop-group">
                        <label>Ruleset</label>
                        <input 
                            type="text" 
                            value={ruleMetadata.ruleset} 
                            onChange={(e) => setRuleMetadata({...ruleMetadata, ruleset: e.target.value})}
                        />
                    </div>
                    <div className="prop-group">
                        <label>Version</label>
                        <input 
                            type="text" 
                            value={ruleMetadata.version} 
                            onChange={(e) => setRuleMetadata({...ruleMetadata, version: e.target.value})}
                        />
                    </div>
                </div>

                <div className="settings-card card-glass">
                    <h5>Governance</h5>
                    <div className="prop-group">
                        <label>Locking Status</label>
                        <div className="lock-status-display">
                            {ruleMetadata.isLocked ? <Lock size={14} className="locked" /> : <Unlock size={14} className="unlocked" />}
                            <span>{ruleMetadata.isLocked ? 'Locked' : 'Unlocked'}</span>
                        </div>
                    </div>
                    <div className="prop-group">
                        <label>Associated Server</label>
                        <input type="text" value={ruleMetadata.server} readOnly />
                    </div>
                </div>
            </div>
        </div>
    );

    const renderTabContent = () => {
        if (activeTab === 'SETTINGS') return <SettingsTab />;
        
        return (
            <div className="sla-designer-content">
                <div className="sla-main-grid">
                    {/* Goal Section */}
                    <div className="sla-card goal-card">
                        <div className="card-banner goal">
                            <Zap size={20} />
                            <h4>Goal</h4>
                            <span className="subtitle">Target time for completion</span>
                        </div>
                        <div className="card-body">
                            <TimeInputToggle section="goal" config={slaData.goal} />
                            
                            <div className="urgency-group">
                                <label>Urgency Increment</label>
                                <div className="urgency-input-wrapper">
                                    <ArrowRight size={14} className="input-icon" />
                                    <input 
                                        type="number" 
                                        value={slaData.goal.urgency} 
                                        onChange={(e) => updateSlaSection('goal', { urgency: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="actions-section">
                                <label>Escalation Actions</label>
                                <div className="actions-management">
                                    {slaData.goal.actions.map((action) => (
                                        <div key={action.id} className="action-row glass-inset">
                                            <div className="action-type-icon">
                                                {action.type === 'NOTIFY' ? <Bell size={14} /> : <Send size={14} />}
                                            </div>
                                            <div className="action-details">
                                                <div className="action-main-info">
                                                    <span className="type">{action.type}</span>
                                                    <span className="to">{action.to}</span>
                                                </div>
                                                {action.type === 'RUN_ACTIVITY' && (
                                                    <div className="action-params glass-inset">
                                                        <label>Parameters</label>
                                                        <input 
                                                            type="text" 
                                                            placeholder="key1=val1, key2=val2"
                                                            value={action.parameters || ''}
                                                            onChange={(e) => {
                                                                const newActions = slaData.goal.actions.map(a => 
                                                                    a.id === action.id ? { ...a, parameters: e.target.value } : a
                                                                );
                                                                updateSlaSection('goal', { actions: newActions });
                                                            }}
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                            <button className="remove-btn" onClick={() => removeAction('goal', action.id)}>
                                                <Trash2 size={12} />
                                            </button>
                                        </div>
                                    ))}
                                    <button className="add-action-btn-styled" onClick={() => addAction('goal')}>
                                        <Plus size={14} />
                                        <span>Add Action</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Deadline Section */}
                    <div className="sla-card deadline-card">
                        <div className="card-banner deadline">
                            <AlertCircle size={20} />
                            <h4>Deadline</h4>
                            <span className="subtitle">Latest acceptable time</span>
                        </div>
                        <div className="card-body">
                            <TimeInputToggle section="deadline" config={slaData.deadline} />
                            
                            <div className="urgency-group">
                                <label>Urgency Increment</label>
                                <div className="urgency-input-wrapper">
                                    <ArrowRight size={14} className="input-icon" />
                                    <input 
                                        type="number" 
                                        value={slaData.deadline.urgency} 
                                        onChange={(e) => updateSlaSection('deadline', { urgency: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="actions-section">
                                <label>Escalation Actions</label>
                                <div className="actions-management">
                                    {slaData.deadline.actions.map((action) => (
                                        <div key={action.id} className="action-row glass-inset">
                                            <div className="action-type-icon">
                                                {action.type === 'TRANSFER' ? <ArrowRight size={14} /> : <Send size={14} />}
                                            </div>
                                            <div className="action-details">
                                                <div className="action-main-info">
                                                    <span className="type">{action.type}</span>
                                                    <span className="to">{action.to}</span>
                                                </div>
                                                {action.type === 'RUN_ACTIVITY' && (
                                                    <div className="action-params glass-inset">
                                                        <label>Parameters</label>
                                                        <input 
                                                            type="text" 
                                                            placeholder="key1=val1, key2=val2"
                                                            value={action.parameters || ''}
                                                            onChange={(e) => {
                                                                const newActions = slaData.deadline.actions.map(a => 
                                                                    a.id === action.id ? { ...a, parameters: e.target.value } : a
                                                                );
                                                                updateSlaSection('deadline', { actions: newActions });
                                                            }}
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                            <button className="remove-btn" onClick={() => removeAction('deadline', action.id)}>
                                                <Trash2 size={12} />
                                            </button>
                                        </div>
                                    ))}
                                    <button className="add-action-btn-styled" onClick={() => addAction('deadline')}>
                                        <Plus size={14} />
                                        <span>Add Action</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Passed Deadline Section */}
                    <div className="sla-card passed-deadline-card">
                        <div className="card-banner repeating">
                            <Clock size={20} />
                            <h4>Passed Deadline</h4>
                            <span className="subtitle">Repeating escalation intervals</span>
                        </div>
                        <div className="card-body">
                            <TimeInputToggle section="passedDeadline" config={slaData.passedDeadline} />
                            
                            <div className="prop-row">
                                <div className="urgency-group">
                                    <label>Increment</label>
                                    <input 
                                        type="number" 
                                        value={slaData.passedDeadline.urgency} 
                                        onChange={(e) => updateSlaSection('passedDeadline', { urgency: e.target.value })}
                                    />
                                </div>
                                <div className="urgency-group">
                                    <label>Events Limit</label>
                                    <input 
                                        type="number" 
                                        value={slaData.passedDeadline.limit} 
                                        onChange={(e) => updateSlaSection('passedDeadline', { limit: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="actions-section">
                                <label>Escalation Actions</label>
                                <div className="actions-management">
                                    {slaData.passedDeadline.actions.map((action) => (
                                        <div key={action.id} className="action-row glass-inset">
                                            <div className="action-type-icon">
                                                <Bell size={14} />
                                            </div>
                                            <div className="action-details">
                                                <div className="action-main-info">
                                                    <span className="type">{action.type}</span>
                                                    <span className="to">{action.to}</span>
                                                </div>
                                                {action.type === 'RUN_ACTIVITY' && (
                                                    <div className="action-params glass-inset">
                                                        <label>Parameters</label>
                                                        <input 
                                                            type="text" 
                                                            placeholder="key1=val1, key2=val2"
                                                            value={action.parameters || ''}
                                                            onChange={(e) => {
                                                                const newActions = slaData.passedDeadline.actions.map(a => 
                                                                    a.id === action.id ? { ...a, parameters: e.target.value } : a
                                                                );
                                                                updateSlaSection('passedDeadline', { actions: newActions });
                                                            }}
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                            <button className="remove-btn" onClick={() => removeAction('passedDeadline', action.id)}>
                                                <Trash2 size={12} />
                                            </button>
                                        </div>
                                    ))}
                                    <button className="add-action-btn-styled" onClick={() => addAction('passedDeadline')}>
                                        <Plus size={14} />
                                        <span>Add Action</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Timeline Visualization */}
                <div className="sla-timeline-viz glass-inset">
                    <h5 className="section-label">Service Level Timeline</h5>
                    <div className="timeline-rail">
                        <div className="timeline-node start" title="Start Time">
                            <div className="node-dot"></div>
                            <span className="node-label">Start</span>
                        </div>
                        <div className="timeline-segment"></div>
                        <div className="timeline-node goal" title="Goal Milestone">
                            <div className="node-dot"></div>
                            <span className="node-label">Goal (+{slaData.goal.urgency})</span>
                        </div>
                        <div className="timeline-segment"></div>
                        <div className="timeline-node deadline" title="Deadline Milestone">
                            <div className="node-dot"></div>
                            <span className="node-label">Deadline (+{slaData.deadline.urgency})</span>
                        </div>
                        <div className="timeline-segment dashed"></div>
                        <div className="timeline-node repeating" title="Repeating Escalations">
                            <div className="node-dot multiple"></div>
                            <span className="node-label">Repeating (+{slaData.passedDeadline.urgency})</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="sla-designer-container glass">
            <RuleHeader />
            {renderTabContent()}
        </div>
    );
};

export default SLADesigner;
