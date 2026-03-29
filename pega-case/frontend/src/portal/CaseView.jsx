import React, { useState, useEffect } from 'react';
import DynamicForm from '../constellation/DynamicForm';
import './CaseView.css';

const CaseView = ({ caseId, onBack }) => {
    const [caseDetails, setCaseDetails] = useState(null);
    const [sectionDef, setSectionDef] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            fetch(`http://localhost:8080/api/v1/cases/${caseId}`).then(r => r.json()).catch(() => null),
            fetch(`http://localhost:8080/api/v1/ui/render/${caseId}?className=Work-Order`).then(r => r.json()).catch(() => null),
        ]).then(([caseData, renderSpec]) => {
            setCaseDetails(caseData);
            if (renderSpec?.layout) setSectionDef(renderSpec);
            setLoading(false);
        });
    }, [caseId]);

    if (loading) return <div className="case-loading">Opening Case {caseId}...</div>;
    if (!caseDetails) return <div className="case-error">Case not found.</div>;

    const stages = ['Submission', 'Verification', 'Underwriting', 'Decision', 'Fulfillment'];
    const currentStageIndex = stages.indexOf(caseDetails.stage) !== -1 ? stages.indexOf(caseDetails.stage) : 0;

    return (
        <div className="case-view-shell fade-in">
            <header className="case-header glass">
                <div className="header-left">
                    <button className="btn-back-icon" onClick={onBack}>←</button>
                    <div className="case-title-group">
                        <div className="case-meta">
                            <span className="case-id">CASE-{caseDetails.id}</span>
                            <span className={`case-priority ${caseDetails.priority.toLowerCase()}`}>{caseDetails.priority}</span>
                        </div>
                        <h1>{caseDetails.subject}</h1>
                    </div>
                </div>
                <div className="header-right">
                    <button className="btn-secondary">Actions</button>
                    <button className="btn-primary">Resolve</button>
                    <div className="avatar-group">
                        <div className="avatar-mini">AD</div>
                    </div>
                </div>
            </header>

            <div className="guided-banner glass-inset">
                <div className="banner-info">
                    <span className="pulse-icon">●</span>
                    <p>Currently in <strong>{caseDetails.stage}</strong> stage. Next step: <strong>{caseDetails.status === 'Pending' ? 'Verification' : 'Manager Review'}</strong></p>
                </div>
                <div className="banner-timer">SLA: 2 days remaining</div>
            </div>

            <nav className="stage-flow gradient-bg">
                {stages.map((stage, index) => (
                    <div 
                        key={stage} 
                        className={`stage-item ${index < currentStageIndex ? 'completed' : index === currentStageIndex ? 'active' : ''}`}
                    >
                        <div className="stage-node">
                            {index < currentStageIndex ? '✓' : index + 1}
                        </div>
                        <span className="stage-label">{stage}</span>
                        {index < stages.length - 1 && <div className="stage-connector"></div>}
                    </div>
                ))}
            </nav>

            <div className="case-body">
                <main className="case-main-content">
                    <section className="case-details-section glass">
                        <div className="section-header">
                            <h4>Case Summary</h4>
                        </div>
                        <div className="details-grid">
                            <div className="detail-item">
                                <label>Status</label>
                                <span className={`value status-pill ${caseDetails.status.toLowerCase()}`}>{caseDetails.status}</span>
                            </div>
                            <div className="detail-item">
                                <label>Assigned To</label>
                                <span className="value user-tag">{caseDetails.assignedTo}</span>
                            </div>
                            <div className="detail-item">
                                <label>Creation Date</label>
                                <span className="value">{new Date(caseDetails.createdDate).toLocaleDateString()}</span>
                            </div>
                            <div className="detail-item">
                                <label>Work Basket</label>
                                <span className="value">CustomerService_WB</span>
                            </div>
                        </div>
                    </section>

                    <section className="case-action-section glass">
                        <div className="section-header">
                            <h4>Current Assignment: {caseDetails.stage}</h4>
                        </div>
                        <div className="dynamic-form-wrapper glass-inset">
                            {sectionDef ? (
                                <DynamicForm
                                    sectionDefinition={sectionDef}
                                    initialData={caseDetails}
                                    onSubmit={(data) => console.log('Form submitted:', data)}
                                />
                            ) : (
                                <LegacyDynamicForm currentStage={caseDetails.stage} />
                            )}
                        </div>
                    </section>
                </main>

                <aside className="case-sidebar">
                    <section className="case-history-section glass">
                        <div className="section-header">
                            <h4>Activity Audit</h4>
                        </div>
                        <div className="history-timeline">
                            {caseDetails.history.map((evt, i) => (
                                <div key={i} className="history-event">
                                    <div className="event-marker"></div>
                                    <div className="event-content">
                                        <p className="event-text">{evt}</p>
                                        <span className="event-time">{i === 0 ? 'Just now' : `${i}h ago`}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="attachments-section glass">
                         <div className="section-header">
                            <h4>Attachments (2)</h4>
                        </div>
                        <div className="file-list">
                            <div className="file-item glass-inset">📄 ID_Card.pdf</div>
                            <div className="file-item glass-inset">📄 Income_Statement.png</div>
                        </div>
                    </section>
                </aside>
            </div>
        </div>
    );
};

const LegacyDynamicForm = ({ currentStage }) => {
    const fieldsByStage = {
        'Submission': [
            { id: 'f1', label: 'Customer Name', type: 'text', placeholder: 'Enter name' },
            { id: 'f2', label: 'Loan Amount', type: 'number', placeholder: '$0.00' }
        ],
        'Verification': [
            { id: 'v1', label: 'ID Document Verified', type: 'checkbox' },
            { id: 'v2', label: 'Employment Proof', type: 'checkbox' },
            { id: 'v3', label: 'Review Notes', type: 'textarea' }
        ],
        'Decision': [
            { id: 'd1', label: 'Final Decision', type: 'select', options: ['Approve', 'Reject', 'Refer'] },
            { id: 'd2', label: 'Reasoning', type: 'textarea' }
        ]
    };

    const fields = fieldsByStage[currentStage] || [
        { id: 'g1', label: 'General Notes', type: 'textarea' }
    ];

    return (
        <form className="dynamic-form" onSubmit={(e) => e.preventDefault()}>
            {fields.map(field => (
                <div key={field.id} className="form-field">
                    <label>{field.label}</label>
                    {field.type === 'textarea' ? (
                        <textarea placeholder={field.placeholder}></textarea>
                    ) : field.type === 'select' ? (
                        <select>
                            {field.options.map(o => <option key={o}>{o}</option>)}
                        </select>
                    ) : (
                        <input type={field.type} placeholder={field.placeholder} />
                    )}
                </div>
            ))}
            <button className="btn-submit">Submit Action</button>
        </form>
    );
};

export default CaseView;
