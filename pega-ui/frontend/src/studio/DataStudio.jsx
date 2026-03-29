import React from 'react';
import './DataStudio.css';

const DataStudio = () => {
    const dataPages = [
        { name: 'D_CustomerDetails', type: 'Thread', source: 'CustomerDB', status: 'Available' },
        { name: 'D_LoanProductList', type: 'Node', source: 'InternalCache', status: 'Available' },
        { name: 'D_CreditScore', type: 'Requestor', source: 'ExternalRest', status: 'Draft' }
    ];

    return (
        <div className="data-studio-container fade-in">
            <header className="data-header">
                <h2>Data Management</h2>
                <button className="btn-primary">+ Add Data Page</button>
            </header>

            <div className="data-grid">
                <section className="data-pages-list glass">
                    <h3>Data Pages</h3>
                    <div className="data-table">
                        <div className="table-row-header">
                            <span>Name</span>
                            <span>Scope</span>
                            <span>Source</span>
                            <span>Status</span>
                        </div>
                        {dataPages.map(page => (
                            <div key={page.name} className="table-row-item">
                                <span className="p-name">{page.name}</span>
                                <span>{page.type}</span>
                                <span>{page.source}</span>
                                <span className={`status ${page.status.toLowerCase()}`}>{page.status}</span>
                            </div>
                        ))}
                    </div>
                </section>

                <aside className="integration-status glass">
                    <h3>External Integration</h3>
                    <div className="status-item">
                        <span className="dot online"></span>
                        <span>Core Banking API</span>
                        <span className="latency">12ms</span>
                    </div>
                    <div className="status-item">
                        <span className="dot error"></span>
                        <span>Credit Bureau REST</span>
                        <span className="error-text">Timeout</span>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default DataStudio;
