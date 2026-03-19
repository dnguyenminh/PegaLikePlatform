import React, { useState } from 'react';
import './DataTransformDesigner.css';

const DataTransformDesigner = ({ ruleName = "InitializeLoanData" }) => {
    const [mappings, setMappings] = useState([
        { target: '.pyLabel', relation: '=', source: '"Initial Application"', id: 1 },
        { target: '.LoanAmount', relation: '=', source: 'Primary.RequestedAmount', id: 2 },
        { target: '.InterestRate', relation: '=', source: 'Declare_Rates.CurrentRate', id: 3 },
        { target: '.pyStatus', relation: '=', source: '"New"', id: 4 }
    ]);

    return (
        <div className="dt-designer-container">
            <header className="designer-header">
                <div className="rule-info">
                    <span className="rule-type-badge dt">DATA TRANSFORM</span>
                    <h2>{ruleName}</h2>
                </div>
                <div className="designer-actions">
                    <button className="btn-primary">+ Add Mapping</button>
                    <button className="btn-secondary">Save</button>
                </div>
            </header>

            <div className="activity-tabs">
                <button className="tab active">Definition</button>
                <button className="tab">Parameters</button>
                <button className="tab">Pages & Classes</button>
            </div>

            <main className="dt-content">
                <div className="mapping-grid-header">
                    <div className="col-action">Action</div>
                    <div className="col-target">Target</div>
                    <div className="col-relation">Relation</div>
                    <div className="col-source">Source</div>
                </div>

                <div className="mapping-list">
                    {mappings.map(mapping => (
                        <div key={mapping.id} className="mapping-row">
                            <div className="col-action">
                                <span className="action-badge set">SET</span>
                            </div>
                            <div className="col-target">
                                <code className="dt-code-input">{mapping.target}</code>
                            </div>
                            <div className="col-relation">=</div>
                            <div className="col-source">
                                <code className="dt-code-input source">{mapping.source}</code>
                            </div>
                        </div>
                    ))}
                    
                    <div className="mapping-row placeholder">
                        <div className="col-action">
                            <span className="action-text">Click to add new mapping...</span>
                        </div>
                    </div>
                </div>
            </main>

            <aside className="dt-helper-sidebar glass">
                <h3>Expressions</h3>
                <div className="helper-list">
                    <div className="helper-item">
                        <span>CurrentDate()</span>
                        <p>Returns system date</p>
                    </div>
                    <div className="helper-item">
                        <span>@Sum(List)</span>
                        <p>Aggregates a list</p>
                    </div>
                </div>
            </aside>
        </div>
    );
};

export default DataTransformDesigner;
