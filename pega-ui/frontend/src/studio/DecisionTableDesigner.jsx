import React from 'react';
import { RuleDesignerShell } from './components/RuleDesignerShell';
import './DecisionTableDesigner.css';

const DEFAULT_PAYLOAD = {
    conditions: [
        { id: 'c1', label: 'Credit Score', property: 'Customer.CreditScore', operator: '>=' },
        { id: 'c2', label: 'Monthly Income', property: 'Customer.Income', operator: '>' }
    ],
    results: [
        { id: 'r1', label: 'Approval Status', property: 'Loan.Status' },
        { id: 'r2', label: 'Interest Rate', property: 'Loan.Rate' }
    ],
    rows: [
        { id: 'row1', conditionValues: ['700', '5000'], resultValues: ['Approved', '4.5%'] },
        { id: 'row2', conditionValues: ['600', '3000'], resultValues: ['Review', '5.5%'] },
        { id: 'row3', conditionValues: ['< 600', '-'], resultValues: ['Rejected', '-'] }
    ]
};

const DecisionTableEditor = ({ payload, setPayload }) => {
    const { conditions = [], results = [], rows = [] } = payload;

    const handleCellChange = (rowIndex, listType, listIndex, value) => {
        const newRows = [...rows];
        newRows[rowIndex][listType][listIndex] = value;
        setPayload({ ...payload, rows: newRows });
    };

    return (
        <div className="decision-table-container glass h-full flex flex-col" data-testid="decision-table-designer-form">
            <header className="designer-toolbar flex items-center justify-between p-4 bg-slate-100 border-b">
                <div className="tools flex gap-2">
                    <button className="tool-btn bg-white border border-slate-300 px-3 py-1 rounded shadow-sm text-sm hover:bg-slate-50" data-testid="add-condition-button">+ Add Condition</button>
                    <button className="tool-btn bg-white border border-slate-300 px-3 py-1 rounded shadow-sm text-sm hover:bg-slate-50">+ Add Result</button>
                    <button className="tool-btn bg-white border border-slate-300 px-3 py-1 rounded shadow-sm text-sm hover:bg-slate-50" data-testid="add-row-button" onClick={() => {
                        const newRow = { 
                            id: `row${Date.now()}`, 
                            conditionValues: Array(conditions.length).fill(''), 
                            resultValues: Array(results.length).fill('') 
                        };
                        setPayload({ ...payload, rows: [...rows, newRow] });
                    }}>+ Add Row</button>
                </div>
                <button className="tool-btn highlight bg-purple-600 text-white px-4 py-1.5 rounded shadow text-sm font-medium hover:bg-purple-700">Test Logic Evaluator</button>
            </header>

            <div className="table-workspace flex-1 overflow-auto p-6 bg-slate-50">
                <div className="decision-grid-wrapper bg-white shadow-sm border border-slate-200 rounded-lg overflow-hidden inline-block min-w-full">
                    <table className="decision-grid w-full text-left border-collapse" data-testid="decision-table-grid">
                        <thead className="bg-slate-100 border-b border-slate-200">
                            <tr>
                                <th rowSpan="2" className="p-3 border-r border-slate-200 text-center text-slate-500 font-semibold w-12">#</th>
                                <th colSpan={conditions.length} className="p-2 border-r border-slate-200 text-center font-bold text-blue-800 bg-blue-50">Conditions (IF)</th>
                                <th colSpan={results.length} className="p-2 border-r border-slate-200 text-center font-bold text-emerald-800 bg-emerald-50">Actions (THEN)</th>
                                <th rowSpan="2" className="p-3 text-center w-16"></th>
                            </tr>
                            <tr>
                                {conditions.map(c => (
                                    <th key={c.id} className="p-2 border-r border-t border-slate-200 bg-white min-w-[150px]">
                                        <div className="flex flex-col gap-1">
                                            <span className="text-xs font-bold text-slate-700">{c.label}</span>
                                            <span className="text-[10px] font-mono text-slate-500">{c.property}</span>
                                            <span className="text-xs font-mono text-blue-600 bg-blue-50 px-1 py-0.5 rounded w-max">{c.operator}</span>
                                        </div>
                                    </th>
                                ))}
                                {results.map(r => (
                                    <th key={r.id} className="p-2 border-r border-t border-slate-200 bg-white min-w-[150px]">
                                        <div className="flex flex-col gap-1">
                                            <span className="text-xs font-bold text-slate-700">{r.label}</span>
                                            <span className="text-[10px] font-mono text-slate-500">{r.property}</span>
                                            <span className="text-xs text-emerald-600 bg-emerald-50 px-1 py-0.5 rounded w-max">= Set</span>
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row, idx) => (
                                <tr key={row.id} className="hover:bg-slate-50 border-b border-slate-100 last:border-0">
                                    <td className="p-2 border-r border-slate-200 text-center text-slate-400 font-mono text-sm">{idx + 1}</td>
                                    
                                    {row.conditionValues.map((val, vIdx) => (
                                        <td key={`c_${vIdx}`} className="p-0 border-r border-slate-200">
                                            <input 
                                                type="text" 
                                                className="w-full h-full p-3 bg-transparent border-0 focus:ring-2 focus:ring-blue-500 outline-none text-sm text-slate-700 font-mono" 
                                                value={val}
                                                onChange={(e) => handleCellChange(idx, 'conditionValues', vIdx, e.target.value)}
                                            />
                                        </td>
                                    ))}
                                    
                                    {row.resultValues.map((val, vIdx) => (
                                        <td key={`r_${vIdx}`} className="p-0 border-r border-slate-200 bg-emerald-50/30">
                                            <input 
                                                type="text" 
                                                className="w-full h-full p-3 bg-transparent border-0 focus:ring-2 focus:ring-emerald-500 outline-none text-sm text-slate-700 font-bold" 
                                                value={val}
                                                onChange={(e) => handleCellChange(idx, 'resultValues', vIdx, e.target.value)}
                                            />
                                        </td>
                                    ))}
                                    
                                    <td className="p-2 text-center">
                                        <button 
                                            className="text-slate-400 hover:text-red-500 transition-colors p-1"
                                            onClick={() => {
                                                const newRows = rows.filter((_, i) => i !== idx);
                                                setPayload({ ...payload, rows: newRows });
                                            }}
                                        >
                                            🗑️
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const DecisionTableDesigner = () => {
    return (
        <RuleDesignerShell 
            ruleType="Rule-Declare-DecisionTable" 
            defaultPayload={DEFAULT_PAYLOAD}
            renderUI={(payload, setPayload) => (
                <DecisionTableEditor payload={payload} setPayload={setPayload} />
            )}
        />
    );
};

export default DecisionTableDesigner;
