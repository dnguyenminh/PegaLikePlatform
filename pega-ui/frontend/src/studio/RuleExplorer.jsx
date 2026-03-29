import React, { useState, useEffect } from 'react';
import './RuleExplorer.css';

const RuleExplorer = ({ onOpenRule }) => {
    const [rules, setRules] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        // Mock data to ensure all newly created designers are visible and testable
        const mockRules = [
            { id: '0', name: 'Personal Loan', type: 'CASE_TYPE', status: 'Available', updatedBy: 'SystemAdmin' },
            { id: '1', name: 'Initialize Loan Data', type: 'DATA_TRANSFORM', status: 'Draft', updatedBy: 'DevUser1' },
            { id: '2', name: 'Customer Details Section', type: 'UI_SECTION', status: 'Available', updatedBy: 'DevUser2' },
            { id: '3', name: 'Credit Bureau Integration', type: 'DATA_PAGE', status: 'Exception', updatedBy: 'SystemAdmin' },
            { id: '4', name: 'Auto Approval Logic', type: 'DECISION_TABLE', status: 'Available', updatedBy: 'DevUser1' },
            { id: '5', name: 'Initialize Case', type: 'ACTIVITY', status: 'Draft', updatedBy: 'SystemAdmin' },
            { id: '6', name: 'Credit Approval Tree', type: 'DECISION_TREE', status: 'Available', updatedBy: 'DevUser1' },
            { id: '7', name: 'Loan Disbursement Flow', type: 'FLOW', status: 'Draft', updatedBy: 'DevUser3' },
            { id: '8', name: 'High Value Loan Report', type: 'REPORT_DEFINITION', status: 'Available', updatedBy: 'DevUser1' }
        ];
        setRules(mockRules);
        setLoading(false);
    }, []);

    const filteredRules = rules.filter(rule => 
        rule.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rule.type.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return <div className="loading-rules">Scanning Ruleset...</div>;

    return (
        <div className="rule-explorer-view">
            <div className="explorer-header">
                <h2>Rule Explorer</h2>
                <div className="search-bar glass-inset">
                    <span className="search-icon">🔍</span>
                    <input 
                        type="text" 
                        placeholder="Search rules, flows, data pages..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="rules-grid">
                {filteredRules.map(rule => (
                    <div key={rule.id} className="rule-card glass animate-card">
                        <div className="rule-icon-large">{getTypeIcon(rule.type)}</div>
                        <div className="rule-info">
                            <h3 className="rule-name">{rule.name}</h3>
                            <span className="rule-type-tag">{rule.type.replace('_', ' ')}</span>
                        </div>
                        <div className="rule-footer">
                            <span className={`status-badge ${rule.status.toLowerCase()}`}>{rule.status}</span>
                            <span className="updated-info">By {rule.updatedBy}</span>
                        </div>
                        <div className="card-hover-overlay">
                            <button className="btn-open" onClick={() => onOpenRule(rule)}>Open Design</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const getTypeIcon = (type) => {
    switch (type) {
        case 'CASE_TYPE': return '📦';
        case 'FLOW': return '🔄';
        case 'DATA_TRANSFORM': return '⚗️';
        case 'UI_SECTION': return '🖼️';
        case 'DATA_PAGE': return '📄';
        case 'DECISION_TABLE': return '📊';
        case 'ACTIVITY': return '⚙️';
        case 'DECISION_TREE': return '🌳';
        case 'REPORT_DEFINITION': return '📈';
        default: return '📜';
    }
};

export default RuleExplorer;
