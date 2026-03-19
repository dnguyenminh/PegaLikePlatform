import React, { useState, useEffect } from 'react';
import './ReportDesigner.css';

const ReportDesigner = ({ onClose }) => {
    const [report, setReport] = useState({
        name: 'Monthly High-Value Loans',
        label: 'Monthly High-Value Loans',
        applyTo: 'Loan-Work-Application',
        description: 'Returns all approved loan applications where the requested amount exceeds 50,000 USD for current month tracking.',
        ruleset: 'LoanApp:01-01-01',
        columns: [
            { id: 1, name: 'ID', label: 'ID', propertyPath: '.pyID', displayOrder: 1 },
            { id: 2, name: 'Applicant Name', label: 'Applicant Name', propertyPath: '.ApplicantName', displayOrder: 2 }
        ],
        filters: [
            { id: 1, propertyPath: 'Loan Amount', operator: 'Greater Than', value: '50000' }
        ]
    });

    const [activeTab, setActiveTab] = useState('query');
    const [previewData, setPreviewData] = useState([]);
    const [isExecuting, setIsExecuting] = useState(false);

    const availableProperties = [
        { name: 'Applicant Name', path: '.ApplicantName' },
        { name: 'Loan Amount', path: '.LoanAmount' },
        { name: 'Credit Score', path: '.CreditScore' },
        { name: 'Status', path: '.pyStatusWork' },
        { name: 'Creation Date', path: '.pxCreateDateTime' },
        { name: 'Priority', path: '.pyPriority' }
    ];

    const addColumn = (prop) => {
        if (report.columns.find(c => c.propertyPath === prop.path)) return;
        
        const newCol = {
            id: Date.now(),
            name: prop.name,
            label: prop.name,
            propertyPath: prop.path,
            displayOrder: report.columns.length + 1
        };
        setReport({ ...report, columns: [...report.columns, newCol] });
    };

    const removeColumn = (id) => {
        setReport({ ...report, columns: report.columns.filter(c => c.id !== id) });
    };

    const addFilter = () => {
        const newFilter = {
            id: Date.now(),
            propertyPath: availableProperties[0].name,
            operator: 'Equals',
            value: ''
        };
        setReport({ ...report, filters: [...report.filters, newFilter] });
    };

    const updateFilter = (id, field, value) => {
        setReport({
            ...report,
            filters: report.filters.map(f => f.id === id ? { ...f, [field]: value } : f)
        });
    };

    const removeFilter = (id) => {
        setReport({ ...report, filters: report.filters.filter(f => f.id !== id) });
    };

    const handleRunReport = async () => {
        setIsExecuting(true);
        setActiveTab('preview');
        
        try {
            // Mock API call to backend
            const response = await fetch('http://localhost:8080/api/reports/1/run');
            const data = await response.json();
            setPreviewData(data);
        } catch (error) {
            console.error('Failed to run report:', error);
            // Fallback to mock data if backend fails
            setPreviewData([
                { ID: 'CASE-5001', 'Applicant Name': 'John Doe', 'Loan Amount': '75000', Status: 'Approved' },
                { ID: 'CASE-5002', 'Applicant Name': 'Jane Smith', 'Loan Amount': '120000', Status: 'Pending' },
                { ID: 'CASE-5003', 'Applicant Name': 'Bob Brown', 'Loan Amount': '60000', Status: 'Approved' }
            ]);
        } finally {
            setIsExecuting(false);
        }
    };

    const handleSave = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/reports', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(report)
            });
            if (response.ok) {
                alert('Report saved successfully!');
            }
        } catch (error) {
            console.error('Save failed:', error);
            alert('Failed to save report. (Check console for details)');
        }
    };

    return (
        <div className="report-designer-container gradient-bg">
            {/* Header */}
            <header className="h-16 glass-panel border-b flex items-center justify-between px-6 z-50">
                <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-gradient-to-br from-brand-purple to-brand-blue rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/20">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                    </div>
                    <h1 className="text-lg font-semibold tracking-tight">Report Designer</h1>
                </div>
                <div className="flex items-center space-x-3">
                    <button onClick={onClose} className="btn-ghost text-sm">Close</button>
                    <button onClick={handleRunReport} className="btn-secondary text-sm">Run</button>
                    <button onClick={handleSave} className="btn-primary text-sm">Save</button>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">
                {/* Left Sidebar */}
                <aside className="w-72 glass-panel border-r flex flex-col p-5 space-y-6">
                    <div className="space-y-2">
                        <label className="text-[11px] font-bold uppercase tracking-widest text-slate-500">Apply to Class</label>
                        <select 
                            value={report.applyTo}
                            onChange={(e) => setReport({...report, applyTo: e.target.value})}
                            className="w-full glass-input rounded-md text-sm px-3 py-2"
                        >
                            <option value="Loan-Work-Application">Loan-Work-Application</option>
                            <option value="User-Profile-Data">User-Profile-Data</option>
                            <option value="Finance-Transactions">Finance-Transactions</option>
                        </select>
                    </div>

                    <div className="flex flex-col flex-1 space-y-3 overflow-hidden">
                        <label className="text-[11px] font-bold uppercase tracking-widest text-slate-500">Available Properties</label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                                <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                            </span>
                            <input className="w-full glass-input pl-9 pr-3 py-2 rounded-md text-sm" placeholder="Search properties..." type="text"/>
                        </div>
                        <div className="flex-1 overflow-y-auto pr-2 space-y-2 scrollbar-hide">
                            {availableProperties.map(prop => (
                                <div 
                                    key={prop.path}
                                    onClick={() => addColumn(prop)}
                                    className="group flex items-center p-2 rounded-lg bg-white/5 border border-white/5 hover:border-white/20 hover:bg-white/10 transition-all cursor-pointer"
                                >
                                    <div className="flex flex-col space-y-0.5 mr-3">
                                        <div className="flex space-x-0.5"><div className="drag-handle-dot"></div><div className="drag-handle-dot"></div></div>
                                        <div className="flex space-x-0.5"><div className="drag-handle-dot"></div><div className="drag-handle-dot"></div></div>
                                    </div>
                                    <span className="text-sm text-slate-300">{prop.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 flex flex-col overflow-hidden bg-slate-950/20">
                    <div className="flex px-8 pt-4 space-x-8 border-b border-white/5">
                        <button 
                            onClick={() => setActiveTab('query')}
                            className={`pb-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'query' ? 'border-brand-purple text-white' : 'border-transparent text-slate-500 hover:text-slate-300'}`}
                        >
                            Query
                        </button>
                        <button 
                            onClick={() => setActiveTab('preview')}
                            className={`pb-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'preview' ? 'border-brand-purple text-white' : 'border-transparent text-slate-500 hover:text-slate-300'}`}
                        >
                            Preview
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide">
                        {activeTab === 'query' ? (
                            <>
                                <section>
                                    <h3 className="text-sm font-semibold mb-4 text-slate-400">Columns</h3>
                                    <div className="flex flex-wrap gap-3">
                                        {report.columns.length > 0 ? report.columns.map(col => (
                                            <div key={col.id} className="flex items-center space-x-2 bg-slate-800/80 border border-slate-700 px-3 py-2 rounded-lg group">
                                                <span className="text-sm text-slate-200">{col.name}</span>
                                                <button onClick={() => removeColumn(col.id)} className="text-slate-500 hover:text-red-400">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth="2"></path></svg>
                                                </button>
                                            </div>
                                        )) : (
                                            <div className="w-full h-32 border-2 border-dashed border-slate-700 rounded-xl flex items-center justify-center bg-slate-900/40">
                                                <p className="text-xs text-slate-500">Click properties on the left to add columns</p>
                                            </div>
                                        )}
                                    </div>
                                </section>

                                <section>
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-sm font-semibold text-slate-400">Query Criteria</h3>
                                        <button onClick={addFilter} className="text-[11px] font-bold text-brand-purple hover:text-purple-400 flex items-center uppercase tracking-wider">
                                            <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 6v6m0 0v6m0-6h6m-6 0H6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                                            Add Row
                                        </button>
                                    </div>
                                    <div className="space-y-3">
                                        {report.filters.map(filter => (
                                            <div key={filter.id} className="grid grid-cols-12 gap-3 items-center">
                                                <div className="col-span-4">
                                                    <select 
                                                        value={filter.propertyPath}
                                                        onChange={(e) => updateFilter(filter.id, 'propertyPath', e.target.value)}
                                                        className="w-full glass-input rounded-md text-sm px-3 py-2"
                                                    >
                                                        {availableProperties.map(p => <option key={p.path} value={p.name}>{p.name}</option>)}
                                                    </select>
                                                </div>
                                                <div className="col-span-3">
                                                    <select 
                                                        value={filter.operator}
                                                        onChange={(e) => updateFilter(filter.id, 'operator', e.target.value)}
                                                        className="w-full glass-input rounded-md text-sm px-3 py-2"
                                                    >
                                                        <option>Equals</option>
                                                        <option>Greater Than</option>
                                                        <option>Less Than</option>
                                                        <option>Contains</option>
                                                    </select>
                                                </div>
                                                <div className="col-span-4">
                                                    <input 
                                                        value={filter.value}
                                                        onChange={(e) => updateFilter(filter.id, 'value', e.target.value)}
                                                        className="w-full glass-input rounded-md text-sm px-3 py-2"
                                                        placeholder="Value..." 
                                                        type="text"
                                                    />
                                                </div>
                                                <div className="col-span-1 flex justify-end">
                                                    <button onClick={() => removeFilter(filter.id)} className="text-slate-600 hover:text-red-400 transition-colors">
                                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </>
                        ) : (
                            <section className="bg-slate-900/60 rounded-xl border border-white/5 overflow-hidden">
                                {isExecuting ? (
                                    <div className="flex items-center justify-center h-64">
                                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-purple"></div>
                                    </div>
                                ) : (
                                    <table className="w-full text-left text-sm">
                                        <thead className="bg-white/5 border-b border-white/10">
                                            <tr>
                                                {report.columns.map(col => (
                                                    <th key={col.id} className="px-6 py-4 font-semibold text-slate-400">{col.name}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/5">
                                            {previewData.length > 0 ? previewData.map((row, idx) => (
                                                <tr key={idx} className="hover:bg-white/5 transition-colors">
                                                    {report.columns.map(col => (
                                                        <td key={col.id} className="px-6 py-4 text-slate-300">{row[col.name]}</td>
                                                    ))}
                                                </tr>
                                            )) : (
                                                <tr>
                                                    <td colSpan={report.columns.length} className="px-6 py-12 text-center text-slate-500 italic">No data returned or report not executed.</td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                )}
                            </section>
                        )}
                    </div>
                </main>

                {/* Right Sidebar */}
                <aside className="w-80 glass-panel border-l flex flex-col p-6 space-y-6">
                    <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-500 mb-2">Report Settings</h2>
                    <div className="space-y-4">
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-slate-400">Report Title</label>
                            <input 
                                value={report.name}
                                onChange={(e) => setReport({...report, name: e.target.value, label: e.target.value})}
                                className="w-full glass-input rounded-md text-sm px-3 py-2" 
                                type="text"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-slate-400">Description</label>
                            <textarea 
                                value={report.description}
                                onChange={(e) => setReport({...report, description: e.target.value})}
                                className="w-full glass-input rounded-md text-sm px-3 py-2 resize-none" 
                                rows="4"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-slate-400">Ruleset / Version</label>
                            <select 
                                value={report.ruleset}
                                onChange={(e) => setReport({...report, ruleset: e.target.value})}
                                className="w-full glass-input rounded-md text-sm px-3 py-2"
                            >
                                <option>LoanApp:01-01-01</option>
                                <option>LoanApp:01-01-02</option>
                                <option>CoreBPM:04-12-01</option>
                            </select>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default ReportDesigner;
