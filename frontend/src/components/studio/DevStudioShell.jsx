import React, { useState } from 'react';
import RuleExplorer from './RuleExplorer';
import FlowDesigner from './FlowDesigner';
import DecisionTableDesigner from './DecisionTableDesigner';
import IntegrationHub from './IntegrationHub';
import AdminConsole from './AdminConsole';
import DataStudio from './DataStudio';
import ActivityDesigner from './ActivityDesigner';
import DataTransformDesigner from './DataTransformDesigner';
import UISectionDesigner from './UISectionDesigner';
import DecisionTreeDesigner from './DecisionTreeDesigner';
import PredictiveAnalyticsOps from './PredictiveAnalyticsOps';
import GenAIBlueprint from './GenAIBlueprint';
import SLADesigner from './SLADesigner';
import ClassRuleDesigner from './ClassRuleDesigner';
import ClassInventory from './ClassInventory';
import CreateClassModal from './CreateClassModal';
import ReportDesigner from './ReportDesigner';
import SecurityDesigner from './SecurityDesigner';
import './DevStudioShell.css';

const DevStudioShell = () => {
    const [collapsed, setCollapsed] = useState(false);
    const [activeTab, setActiveTab] = useState('Rules');
    const [activeRule, setActiveRule] = useState(null);
    const [activeClass, setActiveClass] = useState(null);
    const [showCreateClass, setShowCreateClass] = useState(false);

    const handleRuleOpen = (rule) => {
        setActiveRule(rule);
        if (rule.type === 'CLASS') {
            setActiveClass(rule);
            setActiveTab('Data Model');
        } else if (rule.type === 'FLOW' || rule.type === 'CASE_TYPE') {
            setActiveTab('FlowDesigner');
        } else if (rule.type === 'DECISION_TABLE') {
            setActiveTab('DecisionTableDesigner');
        } else if (rule.type === 'ACTIVITY') {
            setActiveTab('ActivityDesigner');
        } else if (rule.type === 'DATA_TRANSFORM') {
            setActiveTab('DataTransformDesigner');
        } else if (rule.type === 'UI_SECTION') {
            setActiveTab('UISectionDesigner');
        } else if (rule.type === 'DECISION_TREE') {
            setActiveTab('DecisionTreeDesigner');
        } else if (rule.type === 'SLA') {
            setActiveTab('SLADesigner');
        } else if (rule.type === 'REPORT_DEFINITION') {
            setActiveTab('ReportDesigner');
        } else if (rule.type === 'CLASS' || rule.type === 'PROPERTY') {
            setActiveTab('Data Model');
        }
    };

    const sidebarItems = [
        { name: 'App', icon: '📱' },
        { name: 'Blueprints', icon: '📝' },
        { name: 'Rules', icon: '📜' },
        { name: 'Data Model', icon: '🏗️' },
        { name: 'Data', icon: '📊' },
        { name: 'Integration', icon: '🌐' },
        { name: 'Insights', icon: '🧠' },
        { name: 'Security', icon: '🔐' },
        { name: 'Configure', icon: '⚙️' }
    ];

    return (
        <div className={`dev-studio-shell ${collapsed ? 'collapsed' : ''}`}>
            <aside className="studio-sidebar glass">
                <div className="sidebar-header">
                    <div className="logo">AG</div>
                    <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
                        {collapsed ? '→' : '←'}
                    </button>
                </div>
                <nav className="sidebar-nav">
                    {sidebarItems.map(item => (
                        <div 
                            key={item.name} 
                            className={`nav-item ${activeTab === item.name || (activeTab === 'FlowDesigner' && item.name === 'Rules') ? 'active' : ''}`}
                            onClick={() => {
                                setActiveTab(item.name);
                                if (item.name !== 'FlowDesigner') setActiveRule(null);
                            }}
                        >
                            <span className="icon">{item.icon}</span>
                            {!collapsed && <span className="label">{item.name}</span>}
                        </div>
                    ))}
                </nav>
            </aside>

            <main className="studio-main">
                <header className="studio-header glass">
                    <div className="header-left">
                        <div className="app-breadcrumb">
                            <span className="app-name">AntiGravity App</span>
                            <span className="separator">/</span>
                            <span className="current-context">
                                {activeTab === 'FlowDesigner' ? `Flow: ${activeRule?.name}` : activeTab}
                            </span>
                        </div>
                    </div>
                    <div className="header-actions">
                        {activeTab === 'FlowDesigner' && (
                            <button className="btn-secondary" onClick={() => { setActiveTab('Rules'); setActiveRule(null); }}>Close Flow</button>
                        )}
                        <button className="btn-primary create-btn">+ Create</button>
                        <div className="user-profile glass-inset">
                            <span className="avatar">AD</span>
                        </div>
                    </div>
                </header>

                <div className="studio-content fade-in">
                    {activeTab === 'Rules' ? (
                        <RuleExplorer onOpenRule={handleRuleOpen} />
                    ) : activeTab === 'Blueprints' ? (
                        <GenAIBlueprint />
                    ) : activeTab === 'Insights' ? (
                        <PredictiveAnalyticsOps />
                    ) : activeTab === 'FlowDesigner' ? (
                        <FlowDesigner ruleName={activeRule?.name} onOpenRule={handleRuleOpen} />
                    ) : activeTab === 'DecisionTableDesigner' ? (
                        <DecisionTableDesigner ruleName={activeRule?.name} />
                    ) : activeTab === 'ActivityDesigner' ? (
                        <ActivityDesigner ruleName={activeRule?.name} />
                    ) : activeTab === 'DataTransformDesigner' ? (
                        <DataTransformDesigner ruleName={activeRule?.name} />
                    ) : activeTab === 'UISectionDesigner' ? (
                        <UISectionDesigner ruleName={activeRule?.name} />
                    ) : activeTab === 'DecisionTreeDesigner' ? (
                        <DecisionTreeDesigner ruleName={activeRule?.name} />
                    ) : activeTab === 'SLADesigner' ? (
                        <SLADesigner ruleName={activeRule?.name} />
                    ) : activeTab === 'ReportDesigner' ? (
                        <ReportDesigner onClose={() => { setActiveTab('Rules'); setActiveRule(null); }} />
                    ) : activeTab === 'Data Model' ? (
                        activeClass ? (
                            <ClassRuleDesigner 
                                ruleName={activeClass.name} 
                                onClose={() => setActiveClass(null)} 
                            />
                        ) : (
                            <ClassInventory 
                                onSelectClass={(cls) => setActiveClass(cls)} 
                                onCreateNew={() => setShowCreateClass(true)}
                            />
                        )
                    ) : activeTab === 'Data' ? (
                        <DataStudio />
                    ) : activeTab === 'Integration' ? (
                        <IntegrationHub />
                    ) : activeTab === 'Security' ? (
                        <SecurityDesigner />
                    ) : activeTab === 'Configure' ? (
                        <AdminConsole activeView={activeTab} />
                    ) : (
                        <div className="placeholder-view glass">
                            <h2>{activeTab} Management</h2>
                            <p>This module is coming soon in the next development cycle.</p>
                            <div className="loader-line"></div>
                        </div>
                    )}
                </div>
            </main>
            <CreateClassModal 
                isOpen={showCreateClass} 
                onClose={() => setShowCreateClass(false)}
                onCreate={(newClass) => {
                    setActiveClass(newClass);
                    setShowCreateClass(false);
                }}
            />
        </div>
    );
};

export default DevStudioShell;
