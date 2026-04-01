import React from 'react';
import { RuleDesignerShell } from './components/RuleDesignerShell';

const DEFAULT_PAYLOAD = {
    startNode: 'Start',
    nodes: [
        { id: 'Start', type: 'START', next: 'Assignment_1', label: 'Begin Process' },
        { id: 'Assignment_1', type: 'ASSIGNMENT', next: 'End', label: 'Review Application', routeTo: 'Workbasket:Underwriting', flowAction: 'ApproveReject' },
        { id: 'End', type: 'END', label: 'Resolve' }
    ]
};

const FlowEditor = ({ payload, setPayload }) => {
    const { nodes = [] } = payload;

    const addNode = (type) => {
        const id = `${type}_${Date.now()}`;
        const newNode = {
            id, type, label: `New ${type}`, next: 'End'
        };
        // Insert before End if possible
        const newNodes = [...nodes];
        const endIdx = newNodes.findIndex(n => n.type === 'END');
        if (endIdx > 0) {
            newNodes[endIdx - 1].next = id;
            newNodes.splice(endIdx, 0, newNode);
        } else {
            newNodes.push(newNode);
        }
        setPayload({ ...payload, nodes: newNodes });
    };

    const updateNode = (id, field, value) => {
        const updated = nodes.map(n => n.id === id ? { ...n, [field]: value } : n);
        setPayload({ ...payload, nodes: updated });
    };

    const removeNode = (id) => {
        setPayload({ ...payload, nodes: nodes.filter(n => n.id !== id) });
    };

    const getNodeIcon = (type) => {
        switch(type) {
            case 'START': return '🟢';
            case 'END': return '🔴';
            case 'ASSIGNMENT': return '👤';
            case 'SUBPROCESS': return '🔄';
            case 'UTILITY': return '⚙️';
            case 'DECISION': return '🔶';
            default: return '🟦';
        }
    };

    return (
        <div className="flex h-full bg-slate-50">
            {/* Toolbox */}
            <aside data-testid="shape-palette" className="w-64 bg-white border-r border-slate-200 p-4 shrink-0 shadow-sm flex flex-col gap-3 overflow-y-auto">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Flow Shapes</h3>
                
                <button onClick={() => addNode('ASSIGNMENT')} className="flex items-center gap-3 p-3 border border-slate-200 hover:border-blue-400 hover:bg-blue-50 rounded bg-white shadow-sm text-sm font-medium text-slate-700 transition">
                    <span className="text-xl">👤</span> Assignment (User Task)
                </button>
                <button onClick={() => addNode('UTILITY')} className="flex items-center gap-3 p-3 border border-slate-200 hover:border-blue-400 hover:bg-blue-50 rounded bg-white shadow-sm text-sm font-medium text-slate-700 transition">
                    <span className="text-xl">⚙️</span> Utility (System Task)
                </button>
                <button onClick={() => addNode('DECISION')} className="flex items-center gap-3 p-3 border border-slate-200 hover:border-blue-400 hover:bg-blue-50 rounded bg-white shadow-sm text-sm font-medium text-slate-700 transition">
                    <span className="text-xl">🔶</span> Decision Gateway
                </button>
                <button onClick={() => addNode('SUBPROCESS')} className="flex items-center gap-3 p-3 border border-slate-200 hover:border-blue-400 hover:bg-blue-50 rounded bg-white shadow-sm text-sm font-medium text-slate-700 transition">
                    <span className="text-xl">🔄</span> Subprocessor
                </button>
            </aside>

            {/* Sequence Builder Canvas */}
            <main data-testid="flow-canvas" className="flex-1 p-8 overflow-auto bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiNlMmU4ZjAiLz48L3N2Zz4=')]">
                <div className="max-w-2xl mx-auto flex flex-col items-center">
                    {nodes.map((node, index) => (
                        <React.Fragment key={node.id}>
                            <div className="w-full bg-white border border-slate-200 shadow-md rounded-xl p-5 relative group hover:border-blue-400 transition-colors">
                                {node.type !== 'START' && node.type !== 'END' && (
                                    <button 
                                        onClick={() => removeNode(node.id)}
                                        className="absolute -top-3 -right-3 bg-red-100 text-red-600 rounded-full w-8 h-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition shadow hover:bg-red-500 hover:text-white"
                                    >
                                        &times;
                                    </button>
                                )}

                                <div className="flex gap-4">
                                    <div className="flex flex-col items-center justify-center bg-slate-50 w-16 h-16 rounded-lg border border-slate-200 shrink-0">
                                        <span className="text-2xl">{getNodeIcon(node.type)}</span>
                                        <span className="text-[9px] font-bold text-slate-400 mt-1 uppercase">{node.type}</span>
                                    </div>
                                    
                                    <div className="flex-1 flex flex-col gap-3">
                                        <div className="flex gap-4">
                                            <div className="flex-1 flex flex-col gap-1">
                                                <label className="text-xs font-semibold text-slate-500">Shape Name (Label)</label>
                                                <input 
                                                    value={node.label} 
                                                    onChange={(e) => updateNode(node.id, 'label', e.target.value)}
                                                    readOnly={node.type === 'START' || node.type === 'END'}
                                                    className="border border-slate-300 rounded px-3 py-1.5 text-sm font-bold text-slate-800 read-only:bg-slate-50 read-only:text-slate-500"
                                                />
                                            </div>
                                            <div className="flex-1 flex flex-col gap-1">
                                                <label className="text-xs font-semibold text-slate-500">Shape ID (Internal)</label>
                                                <input value={node.id} readOnly className="border border-slate-200 rounded px-3 py-1.5 text-sm font-mono text-slate-400 bg-slate-50" />
                                            </div>
                                        </div>

                                        {node.type === 'ASSIGNMENT' && (
                                            <div className="flex gap-4 p-3 bg-blue-50/50 rounded-lg border border-blue-100 mt-2">
                                                <div className="flex-1 flex flex-col gap-1">
                                                    <label className="text-[10px] font-bold text-blue-600 uppercase tracking-wide">Route To (Operator/Workbasket)</label>
                                                    <input 
                                                        value={node.routeTo || ''} 
                                                        onChange={(e) => updateNode(node.id, 'routeTo', e.target.value)}
                                                        className="border border-blue-200 rounded px-2 py-1 text-sm bg-white" placeholder="e.g. Workqueue:Underwriting" 
                                                    />
                                                </div>
                                                <div className="flex-1 flex flex-col gap-1">
                                                    <label className="text-[10px] font-bold text-blue-600 uppercase tracking-wide">Flow Action (Connector UI)</label>
                                                    <input 
                                                        value={node.flowAction || ''} 
                                                        onChange={(e) => updateNode(node.id, 'flowAction', e.target.value)}
                                                        className="border border-blue-200 rounded px-2 py-1 text-sm bg-white" placeholder="e.g. ApproveReject" 
                                                    />
                                                </div>
                                            </div>
                                        )}
                                        {node.type === 'UTILITY' && (
                                            <div className="flex flex-col gap-1 p-3 bg-purple-50/50 rounded-lg border border-purple-100 mt-2">
                                                <label className="text-[10px] font-bold text-purple-600 uppercase tracking-wide">Rule-Obj-Activity (Automation)</label>
                                                <input 
                                                    value={node.activity || ''} 
                                                    onChange={(e) => updateNode(node.id, 'activity', e.target.value)}
                                                    className="border border-purple-200 rounded px-2 py-1 text-sm bg-white" placeholder="e.g. CallCreditScoringAPI" 
                                                />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Down Arrow / Connector linking to Next */}
                            {node.next && index < nodes.length - 1 && (
                                <div className="flex flex-col items-center my-2 group w-full">
                                    <div className="w-0.5 h-6 bg-slate-300 group-hover:bg-blue-400 transition-colors"></div>
                                    <svg className="w-4 h-4 text-slate-300 group-hover:text-blue-400 transition-colors -mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
                                    
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Next Shape:</span>
                                        <select 
                                            value={node.next} 
                                            onChange={(e) => updateNode(node.id, 'next', e.target.value)}
                                            className="text-xs border-b border-slate-300 bg-transparent text-blue-600 font-mono outline-none focus:border-blue-500"
                                        >
                                            {nodes.filter(n => n.id !== node.id && n.type !== 'START').map(n => (
                                                <option key={n.id} value={n.id}>{n.id}</option>
                                            ))}
                                            <option value="">None (Stop)</option>
                                        </select>
                                    </div>
                                    <div className="w-0.5 h-6 bg-slate-300 group-hover:bg-blue-400 transition-colors mt-1"></div>
                                </div>
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </main>
        </div>
    );
};

const FlowDesigner = () => {
    return (
        <div data-testid="flow-designer-container" style={{ height: '100%' }}>
            <RuleDesignerShell 
                ruleType="Rule-Obj-Flow" 
                defaultPayload={DEFAULT_PAYLOAD}
                renderUI={(payload, setPayload) => (
                    <FlowEditor payload={payload} setPayload={setPayload} />
                )}
            />
        </div>
    );
};

export default FlowDesigner;
