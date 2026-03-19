import React, { useState } from 'react';
import './AdminConsole.css';

const AdminConsole = ({ activeView }) => {
    const [selectedSubView, setSelectedSubView] = useState(activeView === 'Security' ? 'Access Control' : 'Pipelines');

    const orgNodes = [
        { id: 1, name: 'AntiGravity Corp', type: 'Org', children: [
            { id: 2, name: 'Global Operations', type: 'Division', children: [
                { id: 3, name: 'Risk Management', type: 'Unit' },
                { id: 4, name: 'Customer Success', type: 'Unit' }
            ]},
            { id: 5, name: 'Technology', type: 'Division', children: [
                { id: 6, name: 'App Dev', type: 'Unit' },
                { id: 7, name: 'DevOps', type: 'Unit' }
            ]}
        ]}
    ];

    const pipelines = [
        { id: 1, name: 'LoanApp-Production', status: 'Running', progress: 65, version: 'v2.4.1' },
        { id: 2, name: 'DecisionEngine-Beta', status: 'Success', progress: 100, version: 'v1.1.0' },
        { id: 3, name: 'LegacyService-Patch', status: 'Failed', progress: 30, version: 'v0.9.8' }
    ];

    return (
        <div className="admin-console-container">
            <div className="admin-sub-navbar glass">
                <div className="nav-tabs">
                    {activeView === 'Security' ? (
                        <>
                            <div className={`sub-tab ${selectedSubView === 'Access Control' ? 'active' : ''}`} onClick={() => setSelectedSubView('Access Control')}>Access Control</div>
                            <div className={`sub-tab ${selectedSubView === 'Org Structure' ? 'active' : ''}`} onClick={() => setSelectedSubView('Org Structure')}>Org Structure</div>
                            <div className={`sub-tab ${selectedSubView === 'Authentication' ? 'active' : ''}`} onClick={() => setSelectedSubView('Authentication')}>Authentication</div>
                        </>
                    ) : (
                        <>
                            <div className={`sub-tab ${selectedSubView === 'Pipelines' ? 'active' : ''}`} onClick={() => setSelectedSubView('Pipelines')}>Pipelines</div>
                            <div className={`sub-tab ${selectedSubView === 'Job Scheduler' ? 'active' : ''}`} onClick={() => setSelectedSubView('Job Scheduler')}>Job Scheduler</div>
                            <div className={`sub-tab ${selectedSubView === 'Settings' ? 'active' : ''}`} onClick={() => setSelectedSubView('Settings')}>Global Settings</div>
                        </>
                    )}
                </div>
            </div>

            <main className="admin-workspace">
                {selectedSubView === 'Org Structure' && (
                    <div className="org-structure-view glass-inset animate-fade-in">
                        <h3>Organizational Hierarchy</h3>
                        <div className="org-tree">
                            <OrgNode node={orgNodes[0]} />
                        </div>
                    </div>
                )}

                {selectedSubView === 'Pipelines' && (
                    <div className="pipelines-view animate-fade-in">
                        <div className="view-header">
                            <h3>Deployment Pipelines</h3>
                            <button className="btn-primary">+ New Pipeline</button>
                        </div>
                        <div className="pipelines-list">
                            {pipelines.map(pipe => (
                                <div key={pipe.id} className="pipeline-row glass">
                                    <div className="pipe-info">
                                        <span className="pipe-name">{pipe.name}</span>
                                        <span className="pipe-ver">{pipe.version}</span>
                                    </div>
                                    <div className="pipe-status-area">
                                        <div className={`status-pill ${pipe.status.toLowerCase()}`}>{pipe.status}</div>
                                        <div className="progress-bg">
                                            <div className="progress-fill" style={{ width: `${pipe.progress}%` }}></div>
                                        </div>
                                    </div>
                                    <div className="pipe-actions">
                                        <button className="icon-btn">👁️</button>
                                        <button className="icon-btn">⚙️</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {selectedSubView === 'Access Control' && (
                    <div className="access-control-view animate-fade-in">
                        <div className="role-matrix glass">
                            <header className="matrix-header">
                                <h3>Functional Access Matrix</h3>
                                <div className="role-selector">
                                    <span>Role:</span>
                                    <select className="premium-select">
                                        <option>Administrator</option>
                                        <option>Case Worker</option>
                                        <option>Manager</option>
                                    </select>
                                </div>
                            </header>
                            <table className="matrix-table">
                                <thead>
                                    <tr>
                                        <th>Application Module / Action</th>
                                        <th>Create</th>
                                        <th>Read</th>
                                        <th>Update</th>
                                        <th>Delete</th>
                                        <th>Execute</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr><td>Loan Application Processing</td><td>✅</td><td>✅</td><td>✅</td><td>❌</td><td>✅</td></tr>
                                    <tr><td>Credit Scoring Logic</td><td>❌</td><td>✅</td><td>❌</td><td>❌</td><td>✅</td></tr>
                                    <tr><td>Admin Settings</td><td>❌</td><td>❌</td><td>❌</td><td>❌</td><td>❌</td></tr>
                                    <tr><td>Advanced Analytics</td><td>❌</td><td>✅</td><td>❌</td><td>❌</td><td>✅</td></tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {(['Authentication', 'Job Scheduler', 'Settings'].includes(selectedSubView)) && (
                    <div className="placeholder-view glass-inset">
                        <div className="placeholder-content">
                            <span className="icon">🛠️</span>
                            <h3>{selectedSubView} configuration</h3>
                            <p>This panel is currently being established based on the environment specifications.</p>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

const OrgNode = ({ node }) => {
    const [expanded, setExpanded] = useState(true);
    return (
        <div className="tree-node">
            <div className={`node-label-container ${node.type}`} onClick={() => setExpanded(!expanded)}>
                <span className="expand-handle">{node.children ? (expanded ? '▼' : '▶') : '•'}</span>
                <span className="type-icon">{node.type === 'Org' ? '🏢' : node.type === 'Division' ? '📁' : '👤'}</span>
                <span className="name">{node.name}</span>
                <span className="type-badge">{node.type}</span>
            </div>
            {expanded && node.children && (
                <div className="node-children">
                    {node.children.map(child => <OrgNode key={child.id} node={child} />)}
                </div>
            )}
        </div>
    );
};

export default AdminConsole;
