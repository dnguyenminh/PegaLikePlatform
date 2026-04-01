import React from 'react';
import { RuleDesignerShell } from './components/RuleDesignerShell';

const DEFAULT_PAYLOAD = {
    layoutType: 'STACKED',
    components: [
        { id: 'c1', type: 'TextInput', label: 'First Name', property: '.FirstName', required: true },
        { id: 'c2', type: 'TextInput', label: 'Last Name', property: '.LastName', required: true }
    ]
};

const UISectionEditor = ({ payload, setPayload }) => {
    const { layoutType = 'STACKED', components = [] } = payload;

    const addComponent = (type) => {
        const newComp = {
            id: `comp_${Date.now()}`,
            type,
            label: `New ${type}`,
            property: '.NewProperty',
            required: false
        };
        setPayload({ ...payload, components: [...components, newComp] });
    };

    const updateComponent = (id, field, value) => {
        const updated = components.map(c => c.id === id ? { ...c, [field]: value } : c);
        setPayload({ ...payload, components: updated });
    };

    const removeComponent = (id) => {
        setPayload({ ...payload, components: components.filter(c => c.id !== id) });
    };

    return (
        <div data-testid="section-designer-form" className="flex h-full bg-slate-100">
            {/* Toolbox Widget Area */}
            <aside className="w-64 bg-white border-r border-slate-200 flex flex-col items-center py-4 gap-3 shrink-0 overflow-y-auto shadow-sm">
                <h3 className="w-full px-4 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Standard UI Components</h3>
                
                <button onClick={() => addComponent('TextInput')} className="w-56 px-4 py-3 bg-white border border-slate-200 rounded shadow-sm hover:bg-blue-50 hover:border-blue-300 flex items-center gap-3 transition-colors text-slate-700 font-medium">
                    <span className="text-blue-500 bg-blue-100 p-1.5 rounded">📄</span> Text Input
                </button>
                <button onClick={() => addComponent('Dropdown')} className="w-56 px-4 py-3 bg-white border border-slate-200 rounded shadow-sm hover:bg-blue-50 hover:border-blue-300 flex items-center gap-3 transition-colors text-slate-700 font-medium">
                    <span className="text-blue-500 bg-blue-100 p-1.5 rounded">🔽</span> Dropdown
                </button>
                <button onClick={() => addComponent('Checkbox')} className="w-56 px-4 py-3 bg-white border border-slate-200 rounded shadow-sm hover:bg-blue-50 hover:border-blue-300 flex items-center gap-3 transition-colors text-slate-700 font-medium">
                    <span className="text-blue-500 bg-blue-100 p-1.5 rounded">☑️</span> Checkbox
                </button>
                <button onClick={() => addComponent('Button')} className="w-56 px-4 py-3 bg-white border border-slate-200 rounded shadow-sm hover:bg-blue-50 hover:border-blue-300 flex items-center gap-3 transition-colors text-slate-700 font-medium">
                    <span className="text-blue-500 bg-blue-100 p-1.5 rounded">🔘</span> Action Button
                </button>
            </aside>

            {/* Canvas Area */}
            <main className="flex-1 overflow-auto p-8 relative">
                <div className="max-w-3xl mx-auto">
                    <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-slate-700">Canvas Layout</h4>
                        <select 
                            className="text-sm border border-slate-300 rounded px-2 py-1 text-slate-700 bg-white"
                            value={layoutType}
                            onChange={(e) => setPayload({ ...payload, layoutType: e.target.value })}
                        >
                            <option value="STACKED">Stacked (1 Column)</option>
                            <option value="INLINE_GRID_DOUBLE">2 Columns Grid</option>
                            <option value="INLINE_GRID_TRIPLE">3 Columns Grid</option>
                        </select>
                    </div>

                    <div className={`bg-white border-2 border-dashed border-slate-300 rounded-xl p-8 min-h-[400px] shadow-sm
                        ${layoutType === 'INLINE_GRID_DOUBLE' ? 'grid grid-cols-2 gap-6' : ''}
                        ${layoutType === 'INLINE_GRID_TRIPLE' ? 'grid grid-cols-3 gap-6' : ''}
                        ${layoutType === 'STACKED' ? 'flex flex-col gap-6' : ''}
                    `}>
                        {components.length === 0 && (
                            <div className="col-span-full h-full flex flex-col items-center justify-center text-slate-400">
                                <span className="text-4xl mb-2">🎨</span>
                                <p>Drag or click standard components from the toolbox</p>
                            </div>
                        )}

                        {components.map((c, idx) => (
                            <div key={c.id} className="group relative bg-slate-50 border border-slate-200 rounded-lg p-4 hover:border-blue-400 hover:shadow-md transition-all">
                                <button 
                                    onClick={() => removeComponent(c.id)}
                                    className="absolute -top-2 -right-2 bg-red-100 text-red-600 rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 hover:text-white pb-0.5"
                                >
                                    &times;
                                </button>
                                
                                <div className="flex flex-col gap-3">
                                    <div className="flex items-center gap-2">
                                        <span className="text-[10px] font-mono bg-slate-200 text-slate-600 px-1 py-0.5 rounded">{c.type}</span>
                                    </div>
                                    
                                    <div className="flex flex-col gap-1">
                                        <label className="text-xs font-semibold text-slate-500">Label Text</label>
                                        <input 
                                            value={c.label} 
                                            onChange={(e) => updateComponent(c.id, 'label', e.target.value)}
                                            className="text-sm border border-slate-300 rounded px-2 py-1 font-medium text-slate-800"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <label className="text-xs font-semibold text-slate-500">Property Reference</label>
                                        <input 
                                            value={c.property} 
                                            onChange={(e) => updateComponent(c.id, 'property', e.target.value)}
                                            className="text-sm border border-slate-300 rounded px-2 py-1 font-mono text-blue-700 bg-blue-50"
                                        />
                                    </div>
                                    
                                    <div className="flex items-center gap-2 mt-1">
                                        <input 
                                            type="checkbox" 
                                            checked={c.required} 
                                            onChange={(e) => updateComponent(c.id, 'required', e.target.checked)}
                                        />
                                        <span className="text-xs font-medium text-slate-600">Required field</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>

            {/* Properties Panel Area */}
            <aside className="w-72 bg-white border-l border-slate-200 shadow-sm shrink-0 flex flex-col">
                <div className="p-4 border-b border-slate-200 bg-slate-50">
                    <h3 className="font-bold text-slate-700">Section Properties</h3>
                </div>
                <div className="p-5 flex flex-col gap-4 flex-1 overflow-auto">
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase">Accessibility Title</label>
                        <input type="text" className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm" placeholder="e.g. Personal Details" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-500 uppercase">Format</label>
                        <select className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm">
                            <option>Standard Form</option>
                            <option>Boxed Highlights</option>
                            <option>Transparent</option>
                        </select>
                    </div>
                </div>
            </aside>
        </div>
    );
};

const UISectionDesigner = () => {
    return (
        <RuleDesignerShell 
            ruleType="Rule-HTML-Section" 
            defaultPayload={DEFAULT_PAYLOAD}
            renderUI={(payload, setPayload) => (
                <UISectionEditor payload={payload} setPayload={setPayload} />
            )}
        />
    );
};

export default UISectionDesigner;
