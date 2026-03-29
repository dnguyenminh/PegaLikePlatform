import React, { useState } from 'react';
import './GenAIBlueprint.css';

const GenAIBlueprint = () => {
    const [step, setStep] = useState(1);

    return (
        <div className="blueprint-container">
            <header className="blueprint-header">
                <div className="header-content">
                    <h1>GenAI Blueprint Designer</h1>
                    <p>Describe your business process and let AI model the backbone.</p>
                </div>
                <div className="step-indicator">
                    {[1, 2, 3].map(i => (
                        <div key={i} className={`indicator-dot ${step === i ? 'active' : ''} ${step > i ? 'done' : ''}`}></div>
                    ))}
                </div>
            </header>

            <main className="blueprint-main">
                {step === 1 && (
                    <div className="step-content animate-in slide-in-from-right">
                        <h2>What are we building today?</h2>
                        <textarea 
                            placeholder="e.g. A personal loan application process that includes credit check, income verification, and automatic approval for small amounts..." 
                            className="blueprint-input glass"
                        />
                        <button className="btn-primary" onClick={() => setStep(2)}>Analyze Requirements →</button>
                    </div>
                )}

                {step === 2 && (
                    <div className="step-content animate-in slide-in-from-right">
                        <h2>Proposed Case Structure</h2>
                        <div className="proposal-grid">
                            <div className="proposal-card glass">
                                <h3>Stages</h3>
                                <ul>
                                    <li>Submission</li>
                                    <li>Verification</li>
                                    <li>Decison</li>
                                    <li>Disbursement</li>
                                </ul>
                            </div>
                            <div className="proposal-card glass">
                                <h3>Data Objects</h3>
                                <ul>
                                    <li>Applicant</li>
                                    <li>Financials</li>
                                    <li>CreditProfile</li>
                                </ul>
                            </div>
                        </div>
                        <div className="actions">
                            <button className="btn-secondary" onClick={() => setStep(1)}>Back</button>
                            <button className="btn-primary" onClick={() => setStep(3)}>Generate Rulesets →</button>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="step-content success">
                        <div className="success-icon">✨</div>
                        <h2>Application Foundation Created</h2>
                        <p>We've generated 12 rules, 3 case types, and 5 integrations in your dev sandbox.</p>
                        <button className="btn-primary">Go to App Explorer</button>
                    </div>
                )}
            </main>
        </div>
    );
};

export default GenAIBlueprint;
