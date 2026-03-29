import React, { useState, useEffect } from 'react';
import './SLADashboard.css';

const SLADashboard = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('All');

    useEffect(() => {
        // Fetch data from backend
        fetch('http://localhost:8080/api/dashboard/sla')
            .then(res => res.json())
            .then(json => {
                setData(json);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch SLA metrics", err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="loading-spinner">Loading Premium Analytics...</div>;
    if (!data) return <div className="error-message">Unable to load metrics. Core Engine offline.</div>;

    const filteredCases = data.casesNeedingAttention.filter(item => {
        if (filter === 'All') return true;
        if (filter === 'Critical') return item.priority === 'High';
        if (filter === 'Breached') return item.urgencyScore >= 90;
        return true;
    });

    return (
        <div className="sla-dashboard">
            <header className="dashboard-header glass">
                <div className="header-left">
                    <h1>Case SLA Analytics</h1>
                    <p className="subtitle">Real-time Performance Monitoring</p>
                </div>
                <div className="header-right">
                    <div className="time-picker glass-inset">
                        <button>24h</button>
                        <button className="active">7d</button>
                        <button>30d</button>
                    </div>
                </div>
            </header>

            <section className="metrics-row">
                <div className="metric-card glass animate-slide-up">
                    <span className="label">Total Active Cases</span>
                    <div className="value-row">
                        <span className="value">{data.totalActiveCases}</span>
                        <span className="trend positive">+12%</span>
                    </div>
                    <div className="sparkline"></div>
                </div>
                <div className="metric-card glass animate-slide-up delay-1">
                    <span className="label">Within SLA %</span>
                    <div className="gauge-container">
                        <div className="gauge" style={{ '--progress': `${data.withinSLAPercentage}%` }}>
                            <span className="gauge-value">{data.withinSLAPercentage}%</span>
                        </div>
                    </div>
                </div>
                <div className="metric-card glass animate-slide-up delay-2">
                    <span className="label">SLA Breached</span>
                    <div className="value-row">
                        <span className="value critical">{data.slaBreachedCount}</span>
                        <div className="urgency-icon">⚠️</div>
                    </div>
                    <span className="sub-label">Urgent action required</span>
                </div>
                <div className="metric-card glass animate-slide-up delay-3">
                    <span className="label">Avg. Resolution Time</span>
                    <div className="value-row">
                        <span className="value">{data.avgResolutionTime}</span>
                    </div>
                    <span className="trend neutral">Stable</span>
                </div>
            </section>

            <div className="content-grid">
                <main className="table-container glass animate-fade-in">
                    <div className="table-header">
                        <h2>Cases Needing Attention</h2>
                        <div className="table-filters">
                            <button className={filter === 'All' ? 'active' : ''} onClick={() => setFilter('All')}>Show All</button>
                            <button className={filter === 'Critical' ? 'active' : ''} onClick={() => setFilter('Critical')}>Critical Only</button>
                            <button className={filter === 'Breached' ? 'active' : ''} onClick={() => setFilter('Breached')}>Breached Only</button>
                        </div>
                    </div>
                    <table className="attention-table">
                        <thead>
                            <tr>
                                <th>Case ID</th>
                                <th>Subject</th>
                                <th>Priority</th>
                                <th>SLA Deadline</th>
                                <th>Urgency</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredCases.map(item => (
                                <tr key={item.caseId} className="table-row">
                                    <td><code className="case-id">{item.caseId}</code></td>
                                    <td>{item.subject}</td>
                                    <td><span className={`tag ${item.priority.toLowerCase()}`}>{item.priority}</span></td>
                                    <td><span className="deadline">{item.slaDeadline}</span></td>
                                    <td>
                                        <div className="urgency-score">
                                            <div className="dot" style={{ backgroundColor: item.urgencyScore > 80 ? 'var(--crimson)' : item.urgencyScore > 50 ? 'var(--amber)' : 'var(--emerald)' }}></div>
                                            {item.urgencyScore}%
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </main>

                <aside className="stats-sidebar glass animate-fade-in delay-2">
                    <h2>SLA Status by Type</h2>
                    <div className="chart-mock">
                        {data.slaPerformanceByType.map(item => (
                            <div key={item.caseType} className="chart-row">
                                <span className="type-label">{item.caseType}</span>
                                <div className="bar-container">
                                    <div className="bar within" style={{ width: `${(item.withinSLA / (item.withinSLA + item.breached)) * 100}%` }}></div>
                                    <div className="bar breached" style={{ width: `${(item.breached / (item.withinSLA + item.breached)) * 100}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="chart-legend">
                        <span className="legend-item"><i className="emerald"></i> Within SLA</span>
                        <span className="legend-item"><i className="crimson"></i> Breached</span>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default SLADashboard;
