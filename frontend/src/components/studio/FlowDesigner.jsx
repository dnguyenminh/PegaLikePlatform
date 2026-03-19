import React, { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { 
    ReactFlow, 
    useNodesState, 
    useEdgesState, 
    addEdge, 
    reconnectEdge,
    Background, 
    Controls, 
    ConnectionLineType,
    Handle,
    Position,
    Panel,
    ReactFlowProvider,
    useReactFlow
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { 
    Play, 
    Square, 
    Circle, 
    User, 
    Settings, 
    Database, 
    Share2, 
    Zap, 
    MessageSquare, 
    FileText, 
    Paperclip, 
    ArrowRight,
    Cpu,
    BarChart3,
    Mail,
    RefreshCw,
    X,
    ChevronLeft,
    Plus,
    Target,
    Split,
    GitFork,
    Clock,
    Combine,
    ZoomIn,
    ZoomOut,
    Maximize,
    Edit3,
    CheckCircle2,
    Search,
    Lock,
    Unlock,
    Save,
    ChevronDown,
    Trash2,
    Table,
    Trees,
    FileDigit,
    ArrowUpCircle,
    FileCheck,
    Bell,
    Cloud,
    DatabaseZap,
    Brain,
    Bot,
    Terminal,
    Repeat,
    ArrowRightCircle,
    Binary
} from 'lucide-react';
import './FlowDesigner.css';

const getIconForType = (type) => {
    switch(type) {
        case 'start': return Play;
        case 'end': return Square;
        case 'assignment': return User;
        case 'decision': return GitFork;
        case 'decision-table': return Table;
        case 'decision-tree': return Trees;
        case 'fork': return Split;
        case 'wait': return Clock;
        case 'join': return Combine;
        case 'smart': return Zap;
        case 'integration': return Share2;
        case 'ai': return Cpu;
        case 'ai-research': return Bot;
        case 'ai-brain': return Brain;
        case 'automation': return Zap;
        case 'email': return Mail;
        case 'change-stage': return ArrowUpCircle;
        case 'update-case': return RefreshCw;
        case 'persist-case': return Save;
        case 'create-pdf': return FileDigit;
        case 'notification': return Bell;
        case 'rest-api': return Cloud;
        case 'external-db': return DatabaseZap;
        case 'kafka': return Binary;
        case 'terminal': return Terminal;
        case 'loop': return Repeat;
        case 'transition': return ArrowRightCircle;
        default: return Settings;
    }
};

// --- Custom Pega Node Component ---
const PegaNode = ({ data, selected }) => {
    const Icon = getIconForType(data.pegaType);
    
    return (
        <div className={`pega-custom-node ${data.pegaType} ${selected ? 'selected' : ''}`}>
            {data.pegaType !== 'start' && (
                <Handle type="target" position={Position.Left} />
            )}
            
            <div className="node-content glass-inset">
                <div className="node-icon-wrapper">
                    <Icon size={16} />
                </div>
                <div className="node-info">
                    <div className="node-label">{data.label || 'Assignment'}</div>
                    <div className="node-type">{(data.pegaType || '').toUpperCase()}</div>
                </div>
            </div>

            {data.pegaType !== 'end' && (
                <Handle type="source" position={Position.Right} />
            )}
        </div>
    );
};

const nodeTypes = {
    pega: PegaNode
};

// --- Initial Data ---
const initialNodes = [
    { 
        id: 'start', 
        type: 'pega', 
        position: { x: 100, y: 150 }, 
        data: { label: 'Start', pegaType: 'start' } 
    },
    { 
        id: 'step1', 
        type: 'pega', 
        position: { x: 350, y: 150 }, 
        data: { label: 'Collect Data', pegaType: 'assignment' } 
    },
    { 
        id: 'end', 
        type: 'pega', 
        position: { x: 600, y: 150 }, 
        data: { label: 'End', pegaType: 'end' } 
    }
];

const initialEdges = [
    { id: 'e-start-step1', source: 'start', target: 'step1' },
    { id: 'e-step1-end', source: 'step1', target: 'end' }
];

const FlowDesignerContent = ({ ruleName, onOpenRule }) => {
    const [viewMode, setViewMode] = useState('LIFECYCLE'); // 'LIFECYCLE' or 'PROCESS'
    const [activeProcess, setActiveProcess] = useState(null);
    const [panelWidth, setPanelWidth] = useState(400);
    const [isResizing, setIsResizing] = useState(false);
    const [isPanelOpen, setIsPanelOpen] = useState(false);
    const [selectedStage, setSelectedStage] = useState(0);
    const [draftMode, setDraftMode] = useState(true);

    const [ruleMetadata, setRuleMetadata] = useState({
        ruleset: 'AntiGravity-Core',
        version: '01-01-01',
        isLocked: true,
        checkedOut: false,
        server: 'AG-PROD-01'
    });

    // React Flow State
    const [reactFlowNodes, setNodes, onNodesChange] = useNodesState(initialNodes);
    const [reactFlowEdges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
    const [selectedElement, setSelectedElement] = useState(null);
    const reactFlowWrapper = useRef(null);
    const { zoomIn, zoomOut, fitView } = useReactFlow();

    const onConnect = useCallback((params) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

    const onReconnect = useCallback(
        (oldEdge, newConnection) => setEdges((els) => reconnectEdge(oldEdge, newConnection, els)),
        [setEdges]
    );

    const onNodesDelete = useCallback(
        (deletedNodes) => {
            if (selectedElement?.type === 'node' && deletedNodes.some(n => n.id === selectedElement.data.id)) {
                setSelectedElement(null);
            }
        },
        [selectedElement]
    );

    const onEdgesDelete = useCallback(
        (deletedEdges) => {
            if (selectedElement?.type === 'edge' && deletedEdges.some(e => e.id === selectedElement.data.id)) {
                setSelectedElement(null);
            }
        },
        [selectedElement]
    );

    const [stagesList, setStagesList] = useState([
        { 
            id: 's1', 
            name: 'Submission', 
            status: 'completed', 
            type: 'PRIMARY',
            transition: 'GOTO',
            targetStage: 's2',
            skipConditionType: 'none',
            skipConditionValue: '',
            slaRule: 'LoanSLA',
            processes: [
                {
                    id: 'p1',
                    name: 'Collect Customer Data',
                    steps: [{id: 'st1', name: 'Create Case', type: 'STEP'}, {id: 'st2', name: 'Verification', type: 'STEP'}, {id: 'st3', name: 'Duplicate Search', type: 'STEP'}],
                    skipConditionType: 'none',
                    skipConditionValue: '',
                    slaRule: ''
                }
            ]
        },
        { 
            id: 's2', 
            name: 'Underwriting', 
            status: 'active',
            type: 'PRIMARY',
            transition: 'AUTO',
            skipConditionType: 'when',
            skipConditionValue: 'IsAutomaticApproval',
            slaRule: 'UnderwritingSLA',
            processes: [
                {
                    id: 'p2a',
                    name: 'Automated Risk Evaluation',
                    steps: [{id: 'st4', name: 'Credit Check', type: 'STEP'}, {id: 'st5', name: 'Risk Evaluation', type: 'STEP'}],
                    skipConditionType: 'expression',
                    skipConditionValue: 'case.amount < 5000',
                    slaRule: ''
                },
                {
                    id: 'p2b',
                    name: 'Manual Review',
                    steps: [{id: 'st6', name: 'Income Verification', type: 'STEP'}, {id: 'st7', name: 'Decision', type: 'STEP'}],
                    skipConditionType: 'none',
                    skipConditionValue: '',
                    slaRule: ''
                }
            ]
        },
        { 
            id: 's3', 
            name: 'Approval', 
            status: 'pending',
            type: 'PRIMARY',
            transition: 'AUTO',
            skipConditionType: 'none',
            skipConditionValue: '',
            slaRule: 'ApprovalSLA',
            processes: [
                {
                    id: 'p3',
                    name: 'High-Level Approval',
                    steps: [{id: 'st8', name: 'Manager Review', type: 'STEP'}, {id: 'st9', name: 'Quality Audit', type: 'STEP'}],
                    skipConditionType: 'when',
                    skipConditionValue: 'NeedsQualityAudit',
                    slaRule: ''
                }
            ]
        },
        { 
            id: 's4', 
            name: 'Resolution', 
            status: 'pending', 
            type: 'PRIMARY',
            transition: 'RESOLVE',
            skipConditionType: 'none',
            skipConditionValue: '',
            slaRule: 'StandardSLA',
            processes: [
                { id: 'p4', name: 'Case Finalization', skipConditionType: 'none', skipConditionValue: '', slaRule: '', steps: [{id: 'st7', name: 'Notify Customer', type: 'STEP'}, {id: 'st8', name: 'Archive', type: 'STEP'}]}
            ] 
        },
        { 
            id: 'a1', 
            name: 'Cancellation', 
            status: 'pending', 
            type: 'ALTERNATE',
            transition: 'RESOLVE',
            skipConditionType: 'none',
            skipConditionValue: '',
            slaRule: 'StandardSLA',
            processes: [
                { id: 'pa1', name: 'Case Rejection', skipConditionType: 'none', skipConditionValue: '', slaRule: '', steps: [{id: 'sta1', name: 'Log Cancellation', type: 'STEP'}, {id: 'sta2', name: 'Notify Applicant', type: 'STEP'}]}
            ] 
        }
    ]);

    const [activeTab, setActiveTab] = useState('LIFECYCLE'); // 'LIFECYCLE', 'DATA', 'VIEWS', 'SETTINGS', 'HISTORY'
    const [historyLogs, setHistoryLogs] = useState([
        { version: '01-01-01', date: '2026-03-17 10:24:12', user: 'Admin-AG', memo: 'Initial rule creation' },
        { version: '01-01-01', date: '2026-03-17 14:05:45', user: 'Admin-AG', memo: 'Refined SLA integration and stage transitions' }
    ]);

    const RuleHeader = ({ viewMode, activeProcess, draftMode, setDraftMode, setViewMode }) => {
        const isProcessMode = viewMode === 'PROCESS' && activeProcess;
        const processInfo = isProcessMode ? stagesList[activeProcess.stageIdx].processes[activeProcess.processIdx] : null;

        return (
            <div className={`rule-header-enterprise ${isProcessMode ? 'process-context' : ''}`}>
                <div className="header-main-row">
                    <div className="rule-identity">
                        <div className={`rule-type-icon ${isProcessMode ? 'process-icon-bg' : ''}`}>
                            {isProcessMode ? <Zap size={18} /> : <Target size={18} />}
                        </div>
                        <div className="rule-name-wrapper">
                            <div className="rule-primary-info">
                                <h2 className="rule-name">{isProcessMode ? processInfo?.name : 'Personal Loan'}</h2>
                                <span className="save-indicator">Saved</span>
                            </div>
                            <div className="rule-metadata-bar">
                                <span className="id-badge">{isProcessMode ? 'PROCESS' : 'CASE TYPE'}</span>
                                {!isProcessMode && (
                                    <>
                                        <span className="metadata-tag">{ruleMetadata.ruleset}</span>
                                        <span className="metadata-tag">{ruleMetadata.version}</span>
                                        <div className="lock-indicator" title={ruleMetadata.isLocked ? "Ruleset is Locked" : "Ruleset is Unlocked"}>
                                            {ruleMetadata.isLocked ? <Lock size={12} className="locked" /> : <Unlock size={12} className="unlocked" />}
                                        </div>
                                    </>
                                )}
                                {isProcessMode && <span className="metadata-tag">Workflow</span>}
                                <span className="server-id">{ruleMetadata.server}</span>
                            </div>
                        </div>
                    </div>

                    <div className="header-actions">
                        {isProcessMode && (
                            <div className="process-specific-actions">
                                <button 
                                    className={`draft-toggle-header ${draftMode ? 'active' : ''}`} 
                                    onClick={() => setDraftMode(!draftMode)}
                                >
                                    {draftMode ? <Edit3 size={14} /> : <CheckCircle2 size={14} />}
                                    <span>{draftMode ? 'Draft Mode' : 'Production'}</span>
                                </button>
                                <button className="enterprise-btn secondary small-btn" onClick={() => setViewMode('LIFECYCLE')}>
                                    <X size={14} />
                                    <span>Close</span>
                                </button>
                                <div className="divider-v"></div>
                            </div>
                        )}
                        <div className="action-group">
                            <button className={`enterprise-btn secondary ${ruleMetadata.checkedOut ? 'active' : ''}`} title="Private Edit">
                                <Edit3 size={16} />
                                <span>Private Edit</span>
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
                                <div className="menu-item" onClick={() => setActiveTab('HISTORY')}>
                                    <RefreshCw size={14} /> <span>History</span>
                                </div>
                                <div className="menu-item">
                                    <Maximize size={14} /> <span>Save As...</span>
                                </div>
                                <div className="menu-divider"></div>
                                <div className="menu-item danger">
                                    <Trash2 size={14} /> <span>Delete</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                {!isProcessMode && (
                    <div className="header-navigation-row">
                        <div className="nav-tabs-list">
                            {[
                                { id: 'LIFECYCLE', label: 'Lifecycle', icon: Target },
                                { id: 'DATA', label: 'Data Model', icon: Database },
                                { id: 'VIEWS', label: 'Views', icon: FileText },
                                { id: 'SETTINGS', label: 'Settings', icon: Settings }
                            ].map(tab => (
                                <button 
                                    key={tab.id}
                                    className={`nav-tab-item ${activeTab === tab.id ? 'active' : ''}`}
                                    onClick={() => setActiveTab(tab.id)}
                                >
                                    <tab.icon size={14} />
                                    <span>{tab.label}</span>
                                    {activeTab === tab.id && <div className="active-indicator" />}
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        );
    };

    const HistoryTab = () => (
        <div className="history-tab-content animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="history-header">
                <h4>Audit Trail</h4>
                <p>History of changes for Personal Loan case type</p>
            </div>
            <div className="history-table-wrapper card-glass">
                <table className="history-table">
                    <thead>
                        <tr>
                            <th>Version</th>
                            <th>Date & Time</th>
                            <th>Performed By</th>
                            <th>Memo / Revision Note</th>
                        </tr>
                    </thead>
                    <tbody>
                        {historyLogs.map((log, i) => (
                            <tr key={i}>
                                <td className="version">{log.version}</td>
                                <td className="date">{log.date}</td>
                                <td className="user">{log.user}</td>
                                <td className="memo">{log.memo}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

    const SettingsTab = () => (
        <div className="settings-tab-content animate-in fade-in zoom-in duration-300">
            <div className="settings-grid">
                <div className="settings-card card-glass">
                    <h5>General Settings</h5>
                    <div className="prop-group">
                        <label>ID Prefix</label>
                        <input type="text" defaultValue="L-" />
                    </div>
                    <div className="prop-group">
                        <label>Standard Case SLA</label>
                        <div className="search-input-wrapper">
                            <input type="text" placeholder="StandardSLA" />
                            <Search size={14} className="search-icon" />
                        </div>
                    </div>
                </div>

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
                    <h5>Governance & Locking</h5>
                    <div className="prop-group checkbox-group">
                        <input type="checkbox" defaultChecked />
                        <label>Allow concurrent editing</label>
                    </div>
                    <div className="prop-group">
                        <label>Locking Strategy</label>
                        <select className="premium-select">
                            <option>Optimistic Locking</option>
                            <option>Pessimistic Locking</option>
                        </select>
                    </div>
                </div>
            </div>
        </div>
    );

    const DataModelTab = () => (
        <div className="data-model-tab-content animate-in fade-in slide-in-from-left duration-300">
            <div className="tab-header">
                <div className="tab-title-area">
                    <h4>Data Model</h4>
                    <p>Manage properties and data objects for Personal Loan</p>
                </div>
                <button className="tool-btn highlight small">
                    <Plus size={14} /> <span>Add Field</span>
                </button>
            </div>
            <div className="data-grid card-glass">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Field Name</th>
                            <th>Type</th>
                            <th>ID</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Applicant Name</td>
                            <td>Text</td>
                            <td>.ApplicantName</td>
                            <td><span className="badge-status-v2 success">Active</span></td>
                            <td><button className="icon-btn-text"><Settings size={14} /></button></td>
                        </tr>
                        <tr>
                            <td>Loan Amount</td>
                            <td>Decimal</td>
                            <td>.LoanAmount</td>
                            <td><span className="badge-status-v2 success">Active</span></td>
                            <td><button className="icon-btn-text"><Settings size={14} /></button></td>
                        </tr>
                        <tr>
                            <td>Credit Score</td>
                            <td>Integer</td>
                            <td>.CreditScore</td>
                            <td><span className="badge-status-v2 warning">Verification Needed</span></td>
                            <td><button className="icon-btn-text"><Settings size={14} /></button></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );

    const ViewsTab = () => (
        <div className="views-tab-content animate-in fade-in zoom-in duration-300">
            <div className="tab-header">
                <div className="tab-title-area">
                    <h4>UX Views</h4>
                    <p>Configure Constellation UI sections and forms</p>
                </div>
                <button className="tool-btn secondary small">
                    <Plus size={14} /> <span>Create View</span>
                </button>
            </div>
            <div className="views-list-grid">
                {[
                    { name: 'Collect Information', type: 'Form', fields: 8 },
                    { name: 'Review Details', type: 'Review', fields: 12 },
                    { name: 'Confirmation', type: 'Success', fields: 4 },
                    { name: 'Exception Details', type: 'Error', fields: 6 }
                ].map(view => (
                    <div key={view.name} className="view-card card-glass">
                        <div className="view-icon-bg">
                            <FileText size={20} />
                        </div>
                        <div className="view-details">
                            <h5>{view.name}</h5>
                            <div className="view-stats">
                                <span>{view.type}</span>
                                <span className="dot"></span>
                                <span>{view.fields} Fields</span>
                            </div>
                        </div>
                        <div className="view-hover-actions">
                            <button className="tool-btn secondary small">Configure</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
    const handleStageResize = (e) => {
        setIsResizing(true);
        e.preventDefault();
    };

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (isResizing) {
                const newWidth = window.innerWidth - e.clientX;
                if (newWidth > 320 && newWidth < 800) {
                    setPanelWidth(newWidth);
                }
            }
        };
        const handleMouseUp = () => setIsResizing(false);

        if (isResizing) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        }
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isResizing]);

    const onDragStart = (event, nodeType, label, pegaType) => {
        event.dataTransfer.setData('application/reactflow', nodeType);
        event.dataTransfer.setData('label', label);
        event.dataTransfer.setData('pegaType', pegaType);
        event.dataTransfer.effectAllowed = 'move';
    };

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const onDrop = useCallback(
        (event) => {
            event.preventDefault();

            if (!reactFlowWrapper.current) return;

            const type = event.dataTransfer.getData('application/reactflow');
            const label = event.dataTransfer.getData('label');
            const pegaType = event.dataTransfer.getData('pegaType');

            if (typeof type === 'undefined' || !type) {
                return;
            }

            const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
            const position = {
                x: event.clientX - reactFlowBounds.left,
                y: event.clientY - reactFlowBounds.top,
            };
            
            const newNode = {
                id: `node_${Date.now()}`,
                type,
                position,
                data: { label, pegaType },
            };

            setNodes((nds) => nds.concat(newNode));
        },
        [setNodes]
    );

    const handleNodeClick = (event, node) => setSelectedElement({ type: 'node', data: node });
    const handleEdgeClick = (event, edge) => setSelectedElement({ type: 'edge', data: edge });
    const onPaneClick = () => setSelectedElement(null);
    const handleAddProcess = (stageIdx) => {
        const newList = [...stagesList];
        newList[stageIdx].processes.push({
            id: `p${Date.now()}`,
            name: 'New Process',
            skipConditionType: 'none',
            skipConditionValue: '',
            slaRule: '',
            steps: []
        });
        setStagesList(newList);
    };

    const handleAddStage = (type = 'PRIMARY') => {
        const id = `s${stagesList.length + 1}`;
        setStagesList([...stagesList, { 
            id, 
            name: 'New Stage', 
            status: 'pending', 
            type,
            transition: 'AUTO',
            skipConditionType: 'none',
            skipConditionValue: '',
            slaRule: 'StandardSLA',
            processes: [] 
        }]);
        setSelectedStage(stagesList.length);
        setIsPanelOpen(true);
    };

    const handleDeleteStage = (idx) => {
        const newList = [...stagesList];
        newList.splice(idx, 1);
        setStagesList(newList);
        setIsPanelOpen(false);
        setSelectedStage(null);
    };
    const renderTabContent = () => {
        switch (activeTab) {
            case 'LIFECYCLE':
                if (viewMode === 'PROCESS' && activeProcess) {
                    return (
                        <div className="designer-layout process-mode full-canvas">
                            <div className="process-designer-main">
                                <aside className="palette-sidebar glass-inset">
                                    <div className="palette-header">
                                        <h4>Toolbox</h4>
                                        <p>Drag elements</p>
                                    </div>
                                    
                                    <div className="palette-scroll">
                                        <div className="palette-group">
                                            <h5>Basic</h5>
                                            <div className="palette-item" draggable onDragStart={(e) => onDragStart(e, 'pega', 'Start', 'start')} title="Start Element">
                                                <Play size={18} /> <span className="label">Start</span>
                                            </div>
                                            <div className="palette-item" draggable onDragStart={(e) => onDragStart(e, 'pega', 'Assignment', 'assignment')} title="Assignment Element">
                                                <User size={18} /> <span className="label">Assignment</span>
                                            </div>
                                            <div className="palette-item" draggable onDragStart={(e) => onDragStart(e, 'pega', 'End', 'end')} title="End Element">
                                                <Square size={18} /> <span className="label">End</span>
                                            </div>
                                        </div>

                                        <div className="palette-group">
                                            <h5>Logic</h5>
                                            <div className="palette-item" draggable onDragStart={(e) => onDragStart(e, 'pega', 'Decision Table', 'decision-table')} title="Decision Table">
                                                <Table size={18} /> <span className="label">Decision Table</span>
                                            </div>
                                            <div className="palette-item" draggable onDragStart={(e) => onDragStart(e, 'pega', 'Decision Tree', 'decision-tree')} title="Decision Tree">
                                                <Trees size={18} /> <span className="label">Decision Tree</span>
                                            </div>
                                            <div className="palette-item" draggable onDragStart={(e) => onDragStart(e, 'pega', 'Wait', 'wait')} title="Wait">
                                                <Clock size={18} /> <span className="label">Wait</span>
                                            </div>
                                            <div className="palette-item" draggable onDragStart={(e) => onDragStart(e, 'pega', 'Split-Join', 'fork')} title="Split-Join">
                                                <Split size={18} /> <span className="label">Split-Join</span>
                                            </div>
                                        </div>

                                        <div className="palette-group">
                                            <h5>Automations</h5>
                                            <div className="palette-item" draggable onDragStart={(e) => onDragStart(e, 'pega', 'Send Email', 'email')} title="Send Email">
                                                <Mail size={18} /> <span className="label">Send Email</span>
                                            </div>
                                            <div className="palette-item" draggable onDragStart={(e) => onDragStart(e, 'pega', 'Change Stage', 'change-stage')} title="Change Stage">
                                                <ArrowUpCircle size={18} /> <span className="label">Change Stage</span>
                                            </div>
                                            <div className="palette-item" draggable onDragStart={(e) => onDragStart(e, 'pega', 'Update Case', 'update-case')} title="Update Case">
                                                <RefreshCw size={18} /> <span className="label">Update Case</span>
                                            </div>
                                            <div className="palette-item" draggable onDragStart={(e) => onDragStart(e, 'pega', 'Create PDF', 'create-pdf')} title="Create PDF">
                                                <FileDigit size={18} /> <span className="label">Create PDF</span>
                                            </div>
                                        </div>

                                        <div className="palette-group">
                                            <h5>Integration</h5>
                                            <div className="palette-item" draggable onDragStart={(e) => onDragStart(e, 'pega', 'REST API', 'rest-api')} title="REST API">
                                                <Cloud size={18} /> <span className="label">REST API</span>
                                            </div>
                                            <div className="palette-item" draggable onDragStart={(e) => onDragStart(e, 'pega', 'External DB', 'external-db')} title="External DB">
                                                <DatabaseZap size={18} /> <span className="label">External DB</span>
                                            </div>
                                            <div className="palette-item" draggable onDragStart={(e) => onDragStart(e, 'pega', 'Kafka Producer', 'kafka')} title="Kafka Producer">
                                                <Binary size={18} /> <span className="label">Kafka Producer</span>
                                            </div>
                                        </div>

                                        <div className="palette-group">
                                            <h5>AI Agents</h5>
                                            <div className="palette-item" draggable onDragStart={(e) => onDragStart(e, 'pega', 'Research Agent', 'ai-research')} title="Research Agent">
                                                <Bot size={18} /> <span className="label">Research Agent</span>
                                            </div>
                                            <div className="palette-item" draggable onDragStart={(e) => onDragStart(e, 'pega', 'Classification', 'ai-brain')} title="Classification Agent">
                                                <Brain size={18} /> <span className="label">Classification</span>
                                            </div>
                                        </div>
                                    </div>
                                </aside>

                                <div className="react-flow-wrapper" ref={reactFlowWrapper}>
                                    <ReactFlow
                                        nodes={reactFlowNodes}
                                        edges={reactFlowEdges}
                                        onNodesChange={onNodesChange}
                                        onEdgesChange={onEdgesChange}
                                        onConnect={onConnect}
                                        onReconnect={onReconnect}
                                        onDrop={onDrop}
                                        onDragOver={onDragOver}
                                        onNodeClick={handleNodeClick}
                                        onEdgeClick={handleEdgeClick}
                                        onPaneClick={onPaneClick}
                                        onNodesDelete={onNodesDelete}
                                        onEdgesDelete={onEdgesDelete}
                                        nodeTypes={nodeTypes}
                                        connectionLineType={ConnectionLineType.SmoothStep}
                                        deleteKeyCode={['Backspace', 'Delete']}
                                        fitView
                                    >
                                        <Background color="#1e293b" gap={20} />
                                        <Panel position="bottom-left" className="floating-controls-panel glass-inset animate-in fade-in slide-in-from-bottom-4">
                                            <button className="control-btn" title="Zoom In" onClick={() => zoomIn()}>
                                                <ZoomIn size={18} />
                                            </button>
                                            <button className="control-btn" title="Zoom Out" onClick={() => zoomOut()}>
                                                <ZoomOut size={18} />
                                            </button>
                                            <button className="control-btn" title="Fit View" onClick={() => fitView()}>
                                                <Maximize size={18} />
                                            </button>
                                        </Panel>
                                    </ReactFlow>
                                </div>

                                {selectedElement && (
                                    <aside className="property-sidebar glass-sidebar">
                                        <div className="panel-header">
                                            <h4>{selectedElement.type === 'node' ? 'Step Details' : 'Connection'}</h4>
                                            <button className="close-btn" onClick={() => setSelectedElement(null)}><X size={18} /></button>
                                        </div>
                                        <div className="panel-content">
                                            {selectedElement.type === 'node' ? (
                                                <>
                                                    <div className="prop-section">
                                                        <h5>General</h5>
                                                        <div className="prop-group">
                                                            <label>Label</label>
                                                            <input 
                                                                type="text" 
                                                                value={selectedElement.data.data.label}
                                                                onChange={(e) => {
                                                                    const newLabel = e.target.value;
                                                                    setNodes((nds) => nds.map((node) => 
                                                                        node.id === selectedElement.data.id 
                                                                        ? { ...node, data: { ...node.data, label: newLabel } } 
                                                                        : node
                                                                    ));
                                                                    setSelectedElement(prev => ({ 
                                                                        ...prev, 
                                                                        data: { ...prev.data, data: { ...prev.data.data, label: newLabel } } 
                                                                    }));
                                                                }}
                                                            />
                                                        </div>
                                                    </div>

                                                    {selectedElement.data.data.pegaType === 'assignment' && (
                                                        <div className="prop-section">
                                                            <h5>Routing</h5>
                                                            <div className="prop-row">
                                                                <div className="prop-group">
                                                                    <label>Route To</label>
                                                                    <select className="premium-select">
                                                                        <option>Current User</option>
                                                                        <option>Specific User</option>
                                                                        <option>Work Queue</option>
                                                                    </select>
                                                                </div>
                                                                <div className="prop-group">
                                                                    <label>Work Queue</label>
                                                                    <input type="text" placeholder="LoanQueue@Org" />
                                                                </div>
                                                            </div>
                                                            <div className="section-label">Compliance & SLA</div>
                                                            <div className="prop-group">
                                                                <label>SLA Rule</label>
                                                                <div className="search-input-wrapper">
                                                                    <input 
                                                                        type="text" 
                                                                        value={activeProcessInList?.slaRule || ''}
                                                                        onChange={(e) => {
                                                                            const newList = [...stagesList];
                                                                            newList[activeProcess.stageIdx].processes[activeProcess.processIdx].slaRule = e.target.value;
                                                                            setStagesList(newList);
                                                                        }}
                                                                        placeholder="StandardSLA"
                                                                    />
                                                                    <Search size={14} className="search-icon" />
                                                                </div>
                                                                <button 
                                                                    className="tool-btn secondary small-icon-btn" 
                                                                    title="Open SLA Rule"
                                                                    style={{ marginTop: '8px', width: '100%', justifyContent: 'center' }}
                                                                    onClick={() => onOpenRule && onOpenRule({ name: activeProcessInList?.slaRule || 'StandardSLA', type: 'SLA' })}
                                                                >
                                                                    <Edit3 size={14} />
                                                                    <span>Open SLA Rule</span>
                                                                </button>
                                                            </div>
                                                        </div>
                                                    )}

                                                    {selectedElement.data.data.pegaType === 'decision' && (
                                                        <div className="prop-section">
                                                            <h5>Decision Logic</h5>
                                                            <div className="prop-group">
                                                                <label>Decision Type</label>
                                                                <select className="premium-select">
                                                                    <option>Decision Table</option>
                                                                    <option>Decision Tree</option>
                                                                    <option>Boolean Expression</option>
                                                                </select>
                                                            </div>
                                                            <div className="prop-group">
                                                                <label>Rule Name</label>
                                                                <div className="search-input-wrapper">
                                                                    <input type="text" placeholder="Search rules..." />
                                                                    <Search size={14} className="search-icon" />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}

                                                    {selectedElement.data.data.pegaType === 'wait' && (
                                                        <div className="prop-section">
                                                            <h5>Wait Configuration</h5>
                                                            <div className="prop-group">
                                                                <label>Wait Type</label>
                                                                <select 
                                                                    className="premium-select"
                                                                    value={selectedElement.data.data.waitType || 'TIMER'}
                                                                    onChange={(e) => {
                                                                        const val = e.target.value;
                                                                        setNodes((nds) => nds.map((node) => 
                                                                            node.id === selectedElement.data.id 
                                                                            ? { ...node, data: { ...node.data, waitType: val } } 
                                                                            : node
                                                                        ));
                                                                        setSelectedElement(prev => ({ 
                                                                            ...prev, 
                                                                            data: { ...prev.data, data: { ...prev.data.data, waitType: val } } 
                                                                        }));
                                                                    }}
                                                                >
                                                                    <option value="TIMER">Timer</option>
                                                                    <option value="CASE_DEPENDENCY">Case Dependency</option>
                                                                </select>
                                                            </div>
                                                            {selectedElement.data.data.waitType === 'TIMER' ? (
                                                                <div className="prop-group animate-in slide-in-from-top-2">
                                                                    <label>Wait Duration (Seconds)</label>
                                                                    <input 
                                                                        type="number" 
                                                                        value={selectedElement.data.data.durationSeconds || 3600}
                                                                        onChange={(e) => {
                                                                            const val = parseInt(e.target.value);
                                                                            setNodes((nds) => nds.map((node) => 
                                                                                node.id === selectedElement.data.id 
                                                                                ? { ...node, data: { ...node.data, durationSeconds: val } } 
                                                                                : node
                                                                            ));
                                                                            setSelectedElement(prev => ({ 
                                                                            ...prev, 
                                                                            data: { ...prev.data, data: { ...prev.data.data, durationSeconds: val } } 
                                                                        }));
                                                                        }}
                                                                    />
                                                                </div>
                                                            ) : (
                                                                <div className="prop-group animate-in slide-in-from-top-2">
                                                                    <label>Dependent Case Status</label>
                                                                    <input 
                                                                        type="text" 
                                                                        value={selectedElement.data.data.dependentStatus || 'Resolved-Completed'}
                                                                        onChange={(e) => {
                                                                            const val = e.target.value;
                                                                            setNodes((nds) => nds.map((node) => 
                                                                                node.id === selectedElement.data.id 
                                                                                ? { ...node, data: { ...node.data, dependentStatus: val } } 
                                                                                : node
                                                                            ));
                                                                            setSelectedElement(prev => ({ 
                                                                            ...prev, 
                                                                            data: { ...prev.data, data: { ...prev.data.data, dependentStatus: val } } 
                                                                        }));
                                                                        }}
                                                                    />
                                                                </div>
                                                            )}
                                                        </div>
                                                    )}

                                                    <div className="prop-section">
                                                        <h5>Audit</h5>
                                                        <div className="prop-group">
                                                            <label>Audit Note</label>
                                                            <textarea placeholder="Processing history note..." rows={3}></textarea>
                                                        </div>
                                                    </div>
                                                </>
                                            ) : (
                                                <div className="connection-info">
                                                    <div className="prop-section">
                                                        <h5>Path Settings</h5>
                                                        <div className="prop-group">
                                                            <label>Label</label>
                                                            <input type="text" placeholder="e.g. Approved" />
                                                        </div>
                                                        <div className="prop-group">
                                                            <label>Likelihood (%)</label>
                                                            <input type="number" defaultValue={100} min={0} max={100} />
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </aside>
                                )}
                            </div>
                        </div>
                    );
                }
                return (
                    <div className="lifecycle-main">
                        <div className="lifecycle-canvas">
                            <div className="lifecycle-section">
                                <h5 className="section-label">Primary Stages</h5>
                                <div className="stages-row">
                                    {stagesList.filter(s => s.type === 'PRIMARY').map((stage, idx) => {
                                        const globalIdx = stagesList.findIndex(s => s === stage);
                                        const isResolution = stage.transition === 'RESOLVE';
                                        
                                        return (
                                            <div 
                                                key={globalIdx} 
                                                className={`stage-card ${stage.status} ${selectedStage === globalIdx && isPanelOpen ? 'selected' : ''} ${isResolution ? 'resolution-stage' : ''}`}
                                                onClick={() => { setSelectedStage(globalIdx); setIsPanelOpen(true); }}
                                            >
                                                <div className="stage-header">
                                                    <div className="stage-title">
                                                        <span className="idx">{idx + 1}</span>
                                                        <h4>{stage.name}</h4>
                                                        {isResolution && <span className="resolution-badge">Resolution</span>}
                                                    </div>
                                                </div>
                                                <div className="process-container">
                                                    {stage.processes.map((process, pIdx) => (
                                                        <div key={pIdx} className="process-box" onClick={(e) => {
                                                            e.stopPropagation();
                                                            setActiveProcess({ ...process, stageIdx: globalIdx, processIdx: pIdx });
                                                            setViewMode('PROCESS');
                                                        }}>
                                                            <div className="process-header">
                                                                <Zap size={14} className="process-icon" />
                                                                <span className="process-name">{process.name}</span>
                                                                {process.skipConditionType !== 'none' && <Settings size={12} className="skip-icon-indicator" />}
                                                            </div>
                                                            <div className="steps-list">
                                                                {process.steps.map((step, sIdx) => (
                                                                    <div key={sIdx} className="step-item">
                                                                        <div className="step-dot"></div>
                                                                        <span className="step-name">{step.name}</span>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    ))}
                                                    <button className="add-process-btn" onClick={(e) => { e.stopPropagation(); handleAddProcess(globalIdx); }}>
                                                        <Plus size={14} /> Process
                                                    </button>
                                                </div>
                                            </div>
                                        );
                                    })}
                                    <button className="add-stage-btn" onClick={() => handleAddStage('PRIMARY')}>
                                        <Plus size={20} />
                                        Add Stage
                                    </button>
                                </div>
                            </div>

                            <div className="lifecycle-section alternate-section">
                                <h5 className="section-label">Alternate Stages</h5>
                                <div className="stages-row">
                                    {stagesList.filter(s => s.type === 'ALTERNATE').map((stage, idx) => {
                                        const globalIdx = stagesList.findIndex(s => s === stage);
                                        const isResolution = stage.transition === 'RESOLVE';
                                        
                                        return (
                                            <div 
                                                key={globalIdx} 
                                                className={`stage-card alternate ${stage.status} ${selectedStage === globalIdx && isPanelOpen ? 'selected' : ''} ${isResolution ? 'resolution-stage' : ''}`}
                                                onClick={() => { setSelectedStage(globalIdx); setIsPanelOpen(true); }}
                                            >
                                                <div className="stage-header">
                                                    <div className="stage-title">
                                                        <span className="idx">A{idx + 1}</span>
                                                        <h4>{stage.name}</h4>
                                                        {isResolution && <span className="resolution-badge">Resolution</span>}
                                                    </div>
                                                </div>
                                                <div className="process-container">
                                                    {stage.processes.map((process, pIdx) => (
                                                        <div key={pIdx} className="process-box" onClick={(e) => {
                                                            e.stopPropagation();
                                                            setActiveProcess({ ...process, stageIdx: globalIdx, processIdx: pIdx });
                                                            setViewMode('PROCESS');
                                                        }}>
                                                            <div className="process-header">
                                                                <Zap size={14} className="process-icon" />
                                                                <span className="process-name">{process.name}</span>
                                                            </div>
                                                            <div className="steps-list">
                                                                {process.steps.map((step, sIdx) => (
                                                                    <div key={sIdx} className="step-item">
                                                                        <div className="step-dot"></div>
                                                                        <span className="step-name">{step.name}</span>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    ))}
                                                    <button className="add-process-btn" onClick={(e) => { e.stopPropagation(); handleAddProcess(globalIdx); }}>
                                                        <Plus size={14} /> Process
                                                    </button>
                                                </div>
                                            </div>
                                        );
                                    })}
                                    <button className="add-stage-btn alternate" onClick={() => handleAddStage('ALTERNATE')}>
                                        <Plus size={20} />
                                        Add Alternate Stage
                                    </button>
                                </div>
                            </div>
                        </div>

                        {isPanelOpen && selectedStage !== null && stagesList[selectedStage] && (
                            <aside 
                                className="property-sidebar glass-sidebar animate-in slide-in-from-right"
                                style={{ width: `${panelWidth}px` }}
                            >
                                <div className="resize-handle" onMouseDown={handleStageResize}></div>
                                <div className="panel-header">
                                    <h4>Stage: {stagesList[selectedStage].name}</h4>
                                    <button className="close-btn" onClick={() => setIsPanelOpen(false)}><X size={18} /></button>
                                </div>
                                <div className="panel-content">
                                    <div className="prop-section">
                                        <h5>General</h5>
                                        <div className="prop-group">
                                            <label>Stage Name</label>
                                            <input 
                                                type="text" 
                                                value={stagesList[selectedStage].name} 
                                                onChange={(e) => {
                                                    const newList = [...stagesList];
                                                    newList[selectedStage].name = e.target.value;
                                                    setStagesList(newList);
                                                }} 
                                            />
                                        </div>
                                    </div>

                                    <div className="prop-section">
                                        <div className="section-label">Compliance & SLA</div>
                                        <div className="prop-group">
                                            <label>SLA Rule</label>
                                            <div className="search-input-wrapper">
                                                <input 
                                                    type="text" 
                                                    value={stagesList[selectedStage].slaRule}
                                                    placeholder="StandardSLA"
                                                    readOnly
                                                />
                                                <Search size={14} className="search-icon" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="panel-actions">
                                        <button className="delete-stage-btn" onClick={() => handleDeleteStage(selectedStage)}>
                                            <Trash2 size={16} /> <span>Delete Stage</span>
                                        </button>
                                    </div>
                                </div>
                            </aside>
                        )}
                    </div>
                );
            case 'DATA': return <DataModelTab />;
            case 'VIEWS': return <ViewsTab />;
            case 'SETTINGS': return <SettingsTab />;
            case 'HISTORY': return <HistoryTab />;
            default: return null;
        }
    };

    return (
        <div className={`flow-designer-container glass ${isResizing ? 'resizing' : ''}`}>
            <RuleHeader 
                viewMode={viewMode} 
                activeProcess={activeProcess} 
                draftMode={draftMode} 
                setDraftMode={setDraftMode}
                setViewMode={setViewMode}
            />
            <div className="rule-content-wrapper">
                {renderTabContent()}
            </div>
        </div>
    );
};

// Main Export wrapping with Provider
const FlowDesigner = (props) => (
    <ReactFlowProvider>
        <FlowDesignerContent {...props} />
    </ReactFlowProvider>
);

export default FlowDesigner;
