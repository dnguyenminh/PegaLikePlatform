import React, { useState, useEffect } from 'react';
import './UserPortalHome.css';

const UserPortalHome = ({ onCaseSelect }) => {
    const [worklist, setWorklist] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:8080/api/cases/worklist')
            .then(res => res.json())
            .then(json => {
                setWorklist(json);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch worklist", err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="portal-loading">Refreshing My Worklist...</div>;

    return (
        <div className="user-portal-container">
            <header className="portal-header">
                <div className="welcome-section">
                    <h1>Good Morning, Worker One</h1>
                    <p>You have {worklist.length} cases requiring attention today.</p>
                </div>
                <div className="portal-stats">
                    <div className="stat-pill glass">
                        <span className="stat-label">Resolved</span>
                        <span className="stat-value">12</span>
                    </div>
                    <div className="stat-pill glass">
                        <span className="stat-label">Efficiency</span>
                        <span className="stat-value">94%</span>
                    </div>
                </div>
            </header>

            <main className="portal-content">
                <section className="worklist-section glass">
                    <div className="section-header">
                        <h2>My Worklist</h2>
                        <div className="actions">
                            <button className="btn-icon">🔄</button>
                            <button className="btn-icon">⚙️</button>
                        </div>
                    </div>
                    <div className="work-table-container">
                        <table className="work-table">
                            <thead>
                                <tr>
                                    <th>Priority</th>
                                    <th>Case ID</th>
                                    <th>Subject</th>
                                    <th>Stage</th>
                                    <th>Urgency</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {worklist.map(item => (
                                    <tr key={item.id} className="work-row">
                                        <td><span className={`prio-tag ${item.priority.toLowerCase()}`}>{item.priority}</span></td>
                                        <td><code className="id-code">{item.id}</code></td>
                                        <td className="subject-cell">{item.subject}</td>
                                        <td><span className="stage-text">{item.stage}</span></td>
                                        <td>
                                            <div className="urgency-bar">
                                                <div className="fill" style={{ width: `${item.urgency}%`, backgroundColor: getUrgencyColor(item.urgency) }}></div>
                                            </div>
                                        </td>
                                        <td>
                                            <button className="btn-process" onClick={() => onCaseSelect(item.id)}>Process</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <aside className="activity-feed glass">
                    <h2>Recent Activity</h2>
                    <div className="feed-items">
                        <div className="feed-item">
                            <div className="feed-icon">✔️</div>
                            <div className="feed-text">
                                <span className="feed-title">Case C-4920 Resolved</span>
                                <span className="feed-time">10 mins ago</span>
                            </div>
                        </div>
                        <div className="feed-item">
                            <div className="feed-icon">📝</div>
                            <div className="feed-text">
                                <span className="feed-title">New Note on C-5001</span>
                                <span className="feed-time">45 mins ago</span>
                            </div>
                        </div>
                    </div>
                </aside>
            </main>
        </div>
    );
};

const getUrgencyColor = (score) => {
    if (score > 80) return '#ef4444';
    if (score > 50) return '#f59e0b';
    return '#10b981';
};

export default UserPortalHome;
