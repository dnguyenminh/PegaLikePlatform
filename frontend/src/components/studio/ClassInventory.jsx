import React, { useState, useEffect } from 'react';
import { Search, Plus, List, Filter, ChevronRight, Activity, Database } from 'lucide-react';
import './ClassInventory.css';

const ClassInventory = ({ onSelectClass, onCreateNew }) => {
    const [classes, setClasses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchClasses();
    }, []);

    const fetchClasses = async () => {
        setLoading(true);
        try {
            const response = await fetch('http://localhost:8080/api/datamodel/classes');
            if (response.ok) {
                const data = await response.json();
                setClasses(data);
            } else {
                // Mock data for demonstration
                setClasses([
                    { name: 'Work-', label: 'Work', classType: 'ABSTRACT', parentClass: '', ruleset: 'Pega-ProcessEngine', version: '01-01-01' },
                    { name: 'Data-', label: 'Data', classType: 'ABSTRACT', parentClass: '', ruleset: 'Pega-DataModel', version: '01-01-01' },
                    { name: 'Work-PersonalLoan', label: 'Personal Loan', classType: 'CONCRETE', parentClass: 'Work-', ruleset: 'AntiGravity-App', version: '01-01-01' },
                    { name: 'Data-Customer', label: 'Customer', classType: 'CONCRETE', parentClass: 'Data-', ruleset: 'AntiGravity-App', version: '01-01-01' }
                ]);
            }
        } catch (error) {
            console.error('Error fetching classes:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredClasses = classes.filter(cls => 
        cls.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cls.label.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="class-inventory-container fade-in">
            <header className="inventory-header">
                <div className="title-section">
                    <div className="icon-badge">
                        <List size={20} />
                    </div>
                    <div>
                        <h2>Class Inventory</h2>
                        <p>All classes defined in the system explorer</p>
                    </div>
                </div>
                <div className="action-section">
                    <div className="search-box glass-inset">
                        <Search size={16} />
                        <input 
                            type="text" 
                            placeholder="Find classes..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="btn-primary neon-btn" onClick={onCreateNew}>
                        <Plus size={16} />
                        <span>Create Class</span>
                    </button>
                </div>
            </header>

            <div className="inventory-grid glass">
                <table className="inventory-table">
                    <thead>
                        <tr>
                            <th>Class Name</th>
                            <th>Label</th>
                            <th>Type</th>
                            <th>Directed Parent</th>
                            <th>Ruleset</th>
                            <th>Version</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan="6" className="status-row">Loading records...</td></tr>
                        ) : filteredClasses.length > 0 ? (
                            filteredClasses.map(cls => (
                                <tr key={cls.name} className="inventory-row" onClick={() => onSelectClass(cls)}>
                                    <td className="class-name-cell">
                                        <div className="class-id">
                                            <Database size={14} className="cell-icon" />
                                            <span>{cls.name}</span>
                                        </div>
                                    </td>
                                    <td>{cls.label}</td>
                                    <td>
                                        <span className={`type-badge ${cls.classType?.toLowerCase()}`}>
                                            {cls.classType}
                                        </span>
                                    </td>
                                    <td className="parent-cell">{cls.parentClass || 'None'}</td>
                                    <td><span className="ruleset-badge">{cls.ruleset}</span></td>
                                    <td className="version-cell">{cls.version}</td>
                                    <td className="action-cell">
                                        <ChevronRight size={16} />
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr><td colSpan="6" className="status-row">No classes found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            <footer className="inventory-footer">
                <div className="stats">
                    Showing {filteredClasses.length} of {classes.length} classes
                </div>
            </footer>
        </div>
    );
};

export default ClassInventory;
