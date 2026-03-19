import React, { useState } from 'react';
import './PredictiveAnalyticsOps.css';

const PredictiveAnalyticsOps = () => {
    return (
        <div className="predictive-ops-container">
            <header className="designer-header">
                <div className="rule-info">
                    <span className="rule-type-badge predictive">PREDICTIVE OPS</span>
                    <h2>Model Monitoring Console</h2>
                </div>
                <div className="designer-actions">
                    <button className="btn-secondary">Retrain Model</button>
                    <button className="btn-primary">Deploy Champion</button>
                </div>
            </header>

            <main className="predictive-content">
                <div className="model-summary glass">
                    <div className="summary-item">
                        <label>Active Model</label>
                        <span>LoanApproval_v4_H2O</span>
                    </div>
                    <div className="summary-item">
                        <label>Lift</label>
                        <span className="green">2.4x</span>
                    </div>
                    <div className="summary-item">
                        <label>AUC</label>
                        <span>0.89</span>
                    </div>
                </div>

                <div className="monitoring-grid">
                    <div className="grid-item glass">
                        <h3>Model Performance (AUC Over Time)</h3>
                        <div className="mock-chart line-chart">
                            {/* Placeholder for line chart */}
                            <svg viewBox="0 0 400 100" className="chart-svg">
                                <polyline fill="none" stroke="#6366f1" strokeWidth="2" points="0,80 50,70 100,75 150,60 200,65 250,50 300,55 350,40 400,45" />
                            </svg>
                        </div>
                    </div>
                    <div className="grid-item glass">
                        <h3>Adaptive Learning Propensities</h3>
                        <div className="propensity-list">
                            <div className="prop-item">
                                <span>High Earners</span>
                                <div className="bar-bg"><div className="bar-fill" style={{ width: '85%' }}></div></div>
                                <span className="pct">85%</span>
                            </div>
                            <div className="prop-item">
                                <span>First Time Borrowers</span>
                                <div className="bar-bg"><div className="bar-fill" style={{ width: '62%' }}></div></div>
                                <span className="pct">62%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default PredictiveAnalyticsOps;
