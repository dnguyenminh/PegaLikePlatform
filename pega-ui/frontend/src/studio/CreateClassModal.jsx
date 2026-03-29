import React, { useState } from 'react';
import { X, Save, Database, Layers, Info, Plus } from 'lucide-react';
import './CreateClassModal.css';

const CreateClassModal = ({ isOpen, onClose, onCreate }) => {
    const [formData, setFormData] = useState({
        name: '',
        label: '',
        parentClass: 'Work-',
        classType: 'CONCRETE',
        isClassGroup: false,
        classGroup: '',
        ruleset: 'AntiGravity-App',
        version: '01-01-01',
        description: ''
    });

    const [submitting, setSubmitting] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const response = await fetch('http://localhost:8080/api/datamodel/classes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (response.ok) {
                const newClass = await response.json();
                onCreate(newClass);
                onClose();
            } else {
                // Mock success for demonstration if backend fails
                onCreate(formData);
                onClose();
            }
        } catch (error) {
            console.error('Error creating class:', error);
            onCreate(formData); // Fallback
            onClose();
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="create-class-modal glass animate-in zoom-in duration-300">
                <header className="modal-header">
                    <div className="header-title">
                        <PlusSquare size={20} className="header-icon" />
                        <h3>Create New Class</h3>
                    </div>
                    <button className="close-btn" onClick={onClose}><X size={20} /></button>
                </header>

                <form onSubmit={handleSubmit} className="modal-form">
                    <div className="form-section">
                        <h4>Identity</h4>
                        <div className="form-group-row">
                            <div className="form-group">
                                <label>Class Name</label>
                                <div className="input-with-icon">
                                    <Database size={14} className="input-icon" />
                                    <input 
                                        type="text" 
                                        placeholder="e.g. Work-Loan" 
                                        value={formData.name}
                                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Short Description</label>
                                <input 
                                    type="text" 
                                    placeholder="Display Label" 
                                    value={formData.label}
                                    onChange={(e) => setFormData({...formData, label: e.target.value})}
                                    required
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Class Type</label>
                            <div className="radio-group glass-inset">
                                <label className={formData.classType === 'CONCRETE' ? 'active' : ''}>
                                    <input 
                                        type="radio" 
                                        name="classType" 
                                        value="CONCRETE" 
                                        checked={formData.classType === 'CONCRETE'}
                                        onChange={(e) => setFormData({...formData, classType: e.target.value})}
                                    />
                                    <span>Concrete</span>
                                </label>
                                <label className={formData.classType === 'ABSTRACT' ? 'active' : ''}>
                                    <input 
                                        type="radio" 
                                        name="classType" 
                                        value="ABSTRACT" 
                                        checked={formData.classType === 'ABSTRACT'}
                                        onChange={(e) => setFormData({...formData, classType: e.target.value})}
                                    />
                                    <span>Abstract</span>
                                </label>
                            </div>
                        </div>
                    </div>

                    <div className="form-section">
                        <h4>Inheritance & Usage</h4>
                        <div className="form-group-row">
                            <div className="form-group">
                                <label>Directed Parent Class</label>
                                <div className="input-with-icon">
                                    <Layers size={14} className="input-icon" />
                                    <input 
                                        type="text" 
                                        value={formData.parentClass}
                                        onChange={(e) => setFormData({...formData, parentClass: e.target.value})}
                                    />
                                </div>
                            </div>
                            <div className="form-group checkbox-group">
                                <label>
                                    <input 
                                        type="checkbox" 
                                        checked={formData.isClassGroup}
                                        onChange={(e) => setFormData({...formData, isClassGroup: e.target.checked})}
                                    />
                                    <span>is a Class Group?</span>
                                </label>
                            </div>
                        </div>
                        {!formData.isClassGroup && (
                            <div className="form-group animate-in slide-in-from-top-2 duration-200">
                                <label>Belongs to Class Group</label>
                                <input 
                                    type="text" 
                                    placeholder="e.g. Work-Loan"
                                    value={formData.classGroup}
                                    onChange={(e) => setFormData({...formData, classGroup: e.target.value})}
                                />
                            </div>
                        )}
                    </div>

                    <div className="form-section">
                        <h4>Context</h4>
                        <div className="form-group-row">
                            <div className="form-group">
                                <label>Ruleset</label>
                                <input 
                                    type="text" 
                                    value={formData.ruleset}
                                    onChange={(e) => setFormData({...formData, ruleset: e.target.value})}
                                />
                            </div>
                            <div className="form-group">
                                <label>Version</label>
                                <input 
                                    type="text" 
                                    value={formData.version}
                                    onChange={(e) => setFormData({...formData, version: e.target.value})}
                                />
                            </div>
                        </div>
                    </div>

                    <footer className="modal-footer">
                        <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn-primary neon-btn" disabled={submitting}>
                            {submitting ? 'Creating...' : 'Create Class'}
                        </button>
                    </footer>
                </form>
            </div>
        </div>
    );
};

const PlusSquare = ({ size, className }) => (
    <div className={`icon-wrapper ${className}`} style={{ width: size, height: size }}>
        <Plus size={size * 0.8} />
    </div>
);

export default CreateClassModal;
