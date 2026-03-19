import React, { useState } from 'react';
import './ActivityDesigner.css';

const ActivityDesigner = ({ ruleName = "InitializeCase" }) => {
    const [steps, setSteps] = useState([
        { id: 1, method: 'Property-Set', description: 'Initialize case metadata', expanded: true },
        { id: 2, method: 'Page-New', description: 'Create data work page', expanded: false },
        { id: 3, method: 'Call Service', description: 'Invoke external validation', expanded: false }
    ]);

    const addStep = () => {
        const newId = steps.length + 1;
        setSteps([...steps, { id: newId, method: 'Select Method', description: 'New step description', expanded: true }]);
    };

    return (
        <div className="activity-designer-container">
            <header className="designer-header">
                <div className="rule-info">
                    <span className="rule-type-badge activity">ACTIVITY</span>
                    <h2>{ruleName}</h2>
                </div>
                <div className="designer-actions">
                    <button className="btn-secondary">Check Out</button>
                    <button className="btn-primary" onClick={addStep}>+ Add Step</button>
                </div>
            </header>

            <div className="activity-tabs">
                <button className="tab active">Steps</button>
                <button className="tab">Parameters</button>
                <button className="tab">Pages & Classes</button>
                <button className="tab">Security</button>
            </div>

            <main className="activity-content">
                <div className="steps-table-header">
                    <div className="col-id">#</div>
                    <div className="col-method">Method</div>
                    <div className="col-desc">Step Description</div>
                    <div className="col-actions"></div>
                </div>

                <div className="steps-list">
                    {steps.map((step, index) => (
                        <div key={step.id} className={`step-row ${step.expanded ? 'expanded' : ''}`}>
                            <div className="step-summary">
                                <div className="col-id">{index + 1}</div>
                                <div className="col-method">
                                    <select value={step.method} readOnly className="method-select">
                                        <option>{step.method}</option>
                                    </select>
                                </div>
                                <div className="col-desc">
                                    <input type="text" value={step.description} readOnly className="desc-input" />
                                </div>
                                <div className="col-actions">
                                    <button className="btn-icon">⚙️</button>
                                    <button className="btn-icon" onClick={() => {
                                        const newSteps = [...steps];
                                        newSteps[index].expanded = !newSteps[index].expanded;
                                        setSteps(newSteps);
                                    }}>
                                        {step.expanded ? '▼' : '▶'}
                                    </button>
                                </div>
                            </div>

                            {step.expanded && (
                                <div className="step-details animate-in slide-in-from-top-2">
                                    <div className="details-grid">
                                        <div className="detail-section">
                                            <h4>Pre-conditions</h4>
                                            <div className="empty-state">No pre-conditions defined.</div>
                                        </div>
                                        <div className="detail-section">
                                            <h4>Properties / Parameters</h4>
                                            <table className="params-table">
                                                <thead>
                                                    <tr>
                                                        <th>Property</th>
                                                        <th>Value</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    <tr>
                                                        <td>.pxCreateDateTime</td>
                                                        <td>CurrentDateTime()</td>
                                                    </tr>
                                                    <tr>
                                                        <td>.pyStatus</td>
                                                        <td>"New"</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                        <div className="detail-section">
                                            <h4>Transitions / Error Handling</h4>
                                            <div className="transition-row">
                                                <span>On Step Error:</span>
                                                <select className="transition-select">
                                                    <option>Jump to Step...</option>
                                                    <option>Exit Activity</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </main>

            <footer className="activity-footer">
                <div className="status-info">
                    <span>Status: <span className="status-text green">Available</span></span>
                    <span className="divider">|</span>
                    <span>Created by: SystemAdmin</span>
                </div>
            </footer>
        </div>
    );
};

export default ActivityDesigner;
