import React, { useState } from 'react';
import './ManagerPerformanceHub.css';

const ManagerPerformanceHub = () => {
    return (
        <div className="manager-hub-container">
            <header className="hub-header">
                <div className="hub-title">
                    <h1>Performance Operations</h1>
                    <p>Real-time insights into team productivity and case throughput.</p>
                </div>
                <div className="hub-actions">
                    <button className="btn-secondary">📅 Export Schedule</button>
                    <button className="btn-primary">📊 Generate Report</button>
                </div>
            </header>

            <div className="hub-tabs">
                <button className="tab active">Team Performance</button>
                <button className="tab">SLA Health</button>
                <button className="tab">Throughput Trends</button>
                <button className="tab">Resource Allocation</button>
            </div>

            <main className="hub-content">
                <div className="stats-strip">
                    <div className="stat-card glass">
                        <label>Total Cases</label>
                        <span className="value">4,290</span>
                        <span className="trend up">+12.4%</span>
                    </div>
                    <div className="stat-card glass">
                        <label>Avg. Resolution Time</label>
                        <span className="value">2.4 Days</span>
                        <span className="trend down">-0.5 Days</span>
                    </div>
                    <div className="stat-card glass">
                        <label>SLA Compliance</label>
                        <span className="value">98.2%</span>
                        <span className="trend up">+2.1%</span>
                    </div>
                </div>

                <div className="performance-grid">
                    <div className="grid-item large glass">
                        <h3>Team Efficiency Matrix</h3>
                        <div className="mock-chart efficiency-chart">
                            <div className="bar" style={{ height: '70%', background: '#6366f1' }}></div>
                            <div className="bar" style={{ height: '90%', background: '#818cf8' }}></div>
                            <div className="bar" style={{ height: '60%', background: '#4f46e5' }}></div>
                            <div className="bar" style={{ height: '85%', background: '#6366f1' }}></div>
                        </div>
                    </div>
                    <div className="grid-item glass">
                        <h3>Critical SLA Alerts</h3>
                        <div className="alerts-list">
                            <div className="alert-item high">
                                <span className="alert-id">C-5001</span>
                                <span className="alert-msg">Past Deadline</span>
                            </div>
                            <div className="alert-item medium">
                                <span className="alert-id">C-4922</span>
                                <span className="alert-msg">Nearing Goal</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ManagerPerformanceHub;
