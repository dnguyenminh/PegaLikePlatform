import React, { useState } from 'react';
import './DecisionTreeDesigner.css';

const DecisionTreeDesigner = ({ ruleName = "CreditApprovalTree" }) => {
    return (
        <div className="tree-designer-container">
            <header className="designer-header">
                <div className="rule-info">
                    <span className="rule-type-badge tree">DECISION TREE</span>
                    <h2>{ruleName}</h2>
                </div>
                <div className="designer-actions">
                    <button className="btn-secondary">Test Rule</button>
                    <button className="btn-primary">Save</button>
                </div>
            </header>

            <div className="activity-tabs">
                <button className="tab active">Decision Tab</button>
                <button className="tab">Results</button>
                <button className="tab">Parameters</button>
            </div>

            <main className="tree-content">
                <div className="tree-visualizer glass">
                    <div className="tree-node root">
                        <div className="condition">IF (.CreditScore &gt; 700)</div>
                        <div className="branch">
                            <div className="tree-node">
                                <div className="condition">AND (.DebtToIncome &lt; 0.4)</div>
                                <div className="result approved">RETURN "Approved"</div>
                            </div>
                            <div className="tree-node">
                                <div className="condition">OTHERWISE</div>
                                <div className="result review">RETURN "Manual Review"</div>
                            </div>
                        </div>
                    </div>
                    <div className="tree-node root">
                        <div className="condition">OTHERWISE</div>
                        <div className="result rejected">RETURN "Rejected"</div>
                    </div>
                    
                    <button className="btn-add-node">+ Add Branch</button>
                </div>
            </main>

            <aside className="tree-properties glass">
                <h3>Node Properties</h3>
                <div className="placeholder-text">Select a node to edit its properties.</div>
            </aside>
        </div>
    );
};

export default DecisionTreeDesigner;
