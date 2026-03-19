import React, { useState } from 'react';
import './IntegrationHub.css';

const IntegrationHub = () => {
    const [connectors, setConnectors] = useState([
        { id: 1, name: 'CreditBureauREST', type: 'REST', status: 'Healthy', latency: '120ms', endpoints: 3 },
        { id: 2, name: 'LegacyAccountSOAP', type: 'SOAP', status: 'Warning', latency: '450ms', endpoints: 12 },
        { id: 3, name: 'RiskMgmtDB', type: 'Database', status: 'Healthy', latency: '15ms', endpoints: 45 }
    ]);

    const [activeView, setActiveView] = useState('connectors'); // 'connectors', 'mapping', 'datapages'

    return (
        <div className="integration-hub-container">
            <div className="hub-sidebar glass-inset">
                <div className="sidebar-section">
                    <h4>Inventory</h4>
                    <div className={`side-item ${activeView === 'connectors' ? 'active' : ''}`} onClick={() => setActiveView('connectors')}>
                        <span className="icon">🔌</span> Connectors
                    </div>
                    <div className={`side-item ${activeView === 'mapping' ? 'active' : ''}`} onClick={() => setActiveView('mapping')}>
                        <span className="icon">🗺️</span> Mappings
                    </div>
                    <div className={`side-item ${activeView === 'datapages' ? 'active' : ''}`} onClick={() => setActiveView('datapages')}>
                        <span className="icon">📄</span> Data Pages
                    </div>
                </div>
                <div className="sidebar-section">
                    <h4>Monitoring</h4>
                    <div className="side-item"><span className="icon">📈</span> Health Check</div>
                    <div className="side-item"><span className="icon">📜</span> Integration Logs</div>
                </div>
            </div>

            <main className="hub-content">
                <header className="hub-header">
                    <div className="header-info">
                        <h2>{activeView === 'connectors' ? 'Connector Inventory' : activeView === 'mapping' ? 'Data Mappings' : 'Data Pages'}</h2>
                        <p>Manage external systems and data synchronization logic.</p>
                    </div>
                    <button className="btn-primary">+ New {activeView.slice(0, -1)}</button>
                </header>

                <div className="hub-main-view">
                    {activeView === 'connectors' && (
                        <div className="connectors-grid">
                            {connectors.map(conn => (
                                <div key={conn.id} className="connector-card glass">
                                    <div className="card-top">
                                        <div className={`status-dot ${conn.status.toLowerCase()}`}></div>
                                        <span className="type-tag">{conn.type}</span>
                                    </div>
                                    <h3>{conn.name}</h3>
                                    <div className="card-stats">
                                        <div className="stat">
                                            <span className="label">Latency</span>
                                            <span className="value">{conn.latency}</span>
                                        </div>
                                        <div className="stat">
                                            <span className="label">Endpoints</span>
                                            <span className="value">{conn.endpoints}</span>
                                        </div>
                                    </div>
                                    <div className="card-footer">
                                        <button className="btn-ghost">Monitor</button>
                                        <button className="btn-ghost">Edit</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {activeView === 'mapping' && (
                        <div className="mapping-designer glass-inset">
                            <div className="designer-placeholder">
                                <span className="big-icon">🗺️</span>
                                <h3>Mapping Designer</h3>
                                <p>Drag and drop properties to map Source (External) to Target (ClipBoard).</p>
                                <div className="mapping-demo">
                                    <div className="source-side glass">External: credit_score</div>
                                    <div className="arrow">→</div>
                                    <div className="target-side glass">Target: .CreditScore</div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeView === 'datapages' && (
                        <div className="datapages-list glass">
                            <table className="premium-table">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Class</th>
                                        <th>Source</th>
                                        <th>Refresh</th>
                                        <th>Scope</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>D_CustomerDetails</td>
                                        <td>Data-Customer</td>
                                        <td>Connect-REST</td>
                                        <td>1 Hour</td>
                                        <td>Thread</td>
                                    </tr>
                                    <tr>
                                        <td>D_RiskProfile</td>
                                        <td>Data-Risk</td>
                                        <td>Data Transform</td>
                                        <td>Always</td>
                                        <td>Requestor</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default IntegrationHub;
