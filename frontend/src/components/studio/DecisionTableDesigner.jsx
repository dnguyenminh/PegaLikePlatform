import React, { useState } from 'react';
import './DecisionTableDesigner.css';

const DecisionTableDesigner = ({ ruleName }) => {
    const [conditions, setConditions] = useState([
        { id: 1, label: 'Credit Score', property: 'Customer.CreditScore', operator: '>=' },
        { id: 2, label: 'Monthly Income', property: 'Customer.Income', operator: '>' }
    ]);

    const [results, setResults] = useState([
        { id: 1, label: 'Approval Status', property: 'Loan.Status' },
        { id: 2, label: 'Interest Rate', property: 'Loan.Rate' }
    ]);

    const [rows, setRows] = useState([
        { id: 1, values: ['700', '5000', 'Approved', '4.5%'] },
        { id: 2, values: ['600', '3000', 'Review', '5.5%'] },
        { id: 3, values: ['< 600', '-', 'Rejected', '-'] }
    ]);

    return (
        <div className="decision-table-container glass">
            <header className="designer-toolbar">
                <div className="title-area">
                    <span className="type-tag decision">Decision Table</span>
                    <h3>{ruleName || 'Auto-Approval Logic'}</h3>
                </div>
                <div className="tools">
                    <button className="tool-btn">Save</button>
                    <button className="tool-btn">Add Row</button>
                    <button className="tool-btn highlight">Test Logic</button>
                </div>
            </header>

            <div className="table-workspace">
                <div className="decision-grid-wrapper glass-inset">
                    <table className="decision-grid">
                        <thead>
                            <tr className="header-labels">
                                <th rowSpan="2" className="row-num">#</th>
                                <th colSpan={conditions.length} className="col-group condition">Conditions</th>
                                <th colSpan={results.length} className="col-group result">Actions / Results</th>
                                <th rowSpan="2" className="actions-col"></th>
                            </tr>
                            <tr className="property-headers">
                                {conditions.map(c => (
                                    <th key={c.id}>
                                        <div className="prop-header">
                                            <span className="label">{c.label}</span>
                                            <span className="property">{c.property}</span>
                                            <span className="operator">{c.operator}</span>
                                        </div>
                                    </th>
                                ))}
                                {results.map(r => (
                                    <th key={r.id}>
                                        <div className="prop-header">
                                            <span className="label">{r.label}</span>
                                            <span className="property">{r.property}</span>
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row, idx) => (
                                <tr key={row.id}>
                                    <td className="row-num">{idx + 1}</td>
                                    {row.values.map((val, vIdx) => (
                                        <td key={vIdx} className="editable-cell">
                                            <input type="text" defaultValue={val} />
                                        </td>
                                    ))}
                                    <td className="actions-cell">
                                        <button className="row-action-btn">🗑️</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <aside className="property-panel glass-inset">
                <div className="panel-header">
                    <h4>Table Parameters</h4>
                </div>
                <div className="panel-content">
                    <div className="prop-group">
                        <label>Evaluation Mode</label>
                        <select className="premium-select">
                            <option>Evaluate All Rows</option>
                            <option>First Match Only</option>
                        </select>
                    </div>
                    <div className="prop-group">
                        <label>Result Aggregation</label>
                        <select className="premium-select">
                            <option>Highest Priority</option>
                            <option>Sum All Matches</option>
                        </select>
                    </div>
                    <div className="data-dictionary">
                        <h5>Available Properties</h5>
                        <div className="dict-items">
                            <div className="dict-item">Customer.CreditScore</div>
                            <div className="dict-item">Customer.Age</div>
                            <div className="dict-item">Loan.Amount</div>
                            <div className="dict-item">Loan.Type</div>
                        </div>
                    </div>
                </div>
            </aside>
        </div>
    );
};

export default DecisionTableDesigner;
