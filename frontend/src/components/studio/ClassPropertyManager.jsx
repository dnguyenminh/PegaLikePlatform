import React, { useState, useEffect } from 'react';
import PropertyRuleDesigner from './PropertyRuleDesigner';
import './ClassPropertyManager.css';

const ClassPropertyManager = () => {
    const [classes, setClasses] = useState([
        { name: 'Work-', label: 'Work', type: 'Root' },
        { name: 'Data-', label: 'Data', type: 'Root' },
        { name: 'Work-PersonalLoan', label: 'Personal Loan', type: 'Case' }
    ]);
    const [selectedClass, setSelectedClass] = useState('Work-PersonalLoan');
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(false);
    const [editingProperty, setEditingProperty] = useState(null);

    useEffect(() => {
        fetchProperties(selectedClass);
    }, [selectedClass]);

    const fetchProperties = async (className) => {
        setLoading(true);
        try {
            const response = await fetch(`http://localhost:8080/api/datamodel/classes/${className}/properties`);
            if (response.ok) {
                const data = await response.json();
                setProperties(data);
            } else {
                // Mock data for demonstration if backend is not yet populated
                setProperties([
                    { name: 'pyID', label: 'Case ID', type: 'Text', ruleset: 'PLP', version: '01-01-01' },
                    { name: 'LoanAmount', label: 'Loan Amount', type: 'Integer', ruleset: 'PLP', version: '01-01-01' },
                    { name: 'Customer', label: 'Customer Info', type: 'Page', ruleset: 'PLP', version: '01-01-01' }
                ]);
            }
        } catch (error) {
            console.error('Error fetching properties:', error);
        } finally {
            setLoading(false);
        }
    };

    const getTypeBadgeClass = (type) => {
        switch (type.toLowerCase()) {
            case 'text': return 'badge-text';
            case 'integer': return 'badge-integer';
            case 'page': return 'badge-page';
            case 'page list': return 'badge-pagelist';
            default: return 'badge-default';
        }
    };

    return (
        <div className="class-property-manager fade-in">
            <div className="explorer-sidebar glass">
                <div className="sidebar-header-title">
                    <span className="icon">📂</span>
                    <h3>Class Explorer</h3>
                </div>
                <div className="class-tree">
                    {classes.map(cls => (
                        <div 
                            key={cls.name} 
                            className={`class-node ${selectedClass === cls.name ? 'active' : ''}`}
                            onClick={() => setSelectedClass(cls.name)}
                        >
                            <span className="node-icon">{cls.type === 'Root' ? '📁' : '📄'}</span>
                            <span className="node-label">{cls.name}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="main-property-view">
                <header className="property-view-header glass">
                    <div className="header-info">
                        <h2>Data Model: <span className="highlight">{selectedClass}</span></h2>
                        <div className="search-bar glass-inset">
                            <span className="search-icon">🔍</span>
                            <input type="text" placeholder="Search properties..." />
                        </div>
                    </div>
                    <button className="btn-primary neon-btn">+ Add Property</button>
                </header>

                <div className="property-grid-container glass">
                    <table className="property-grid">
                        <thead>
                            <tr>
                                <th>Property Name</th>
                                <th>Label</th>
                                <th>Type</th>
                                <th>Ruleset:Version</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr><td colSpan="5" className="loading-state">Loading properties...</td></tr>
                            ) : properties.length > 0 ? (
                                properties.map(prop => (
                                    <tr key={prop.name} className="property-row">
                                        <td className="prop-name">{prop.name}</td>
                                        <td>{prop.label}</td>
                                        <td>
                                            <span className={`type-badge ${getTypeBadgeClass(prop.type)}`}>
                                                {prop.type}
                                            </span>
                                        </td>
                                        <td className="prop-version">{prop.ruleset}:{prop.version}</td>
                                        <td>
                                            <button 
                                                className="btn-icon"
                                                onClick={() => setEditingProperty(prop)}
                                            >⚙️</button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan="5" className="empty-state">No properties found for this class.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            {editingProperty && (
                <div className="property-designer-modal-overlay">
                    <PropertyRuleDesigner 
                        property={editingProperty}
                        className={selectedClass}
                        onClose={() => setEditingProperty(null)}
                        onSave={(updated) => {
                            setProperties(props => props.map(p => p.name === updated.name ? updated : p));
                            setEditingProperty(null);
                        }}
                    />
                </div>
            )}
        </div>
    );
};

export default ClassPropertyManager;
