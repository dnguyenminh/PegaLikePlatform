import React from 'react';
import { ChevronLeft, Save, X, User, Mail, Shield, Globe } from 'lucide-react';
import './SecurityDesigner.css'; // Reusing some styles

const OperatorDesigner = ({ operator, onSave, onCancel }) => {
  return (
    <div className="operator-designer-overlay">
      <div className="operator-designer-modal glass">
        <header className="modal-header">
          <div className="header-left">
            <User size={24} color="#58a6ff" />
            <h2>{operator ? 'Edit Operator' : 'Create Operator'}</h2>
          </div>
          <div className="header-actions">
            <button className="btn-secondary" onClick={onCancel}><X size={18} /> Cancel</button>
            <button className="primary-btn" onClick={onSave}><Save size={18} /> Save</button>
          </div>
        </header>

        <main className="modal-body">
          <section className="form-section">
            <h3>Identity</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Operator ID</label>
                <input type="text" placeholder="e.g. jdoe" defaultValue={operator?.operatorId} />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="john.doe@example.com" defaultValue={operator?.email} />
              </div>
              <div className="form-group">
                <label>First Name</label>
                <input type="text" defaultValue={operator?.firstName} />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input type="text" defaultValue={operator?.lastName} />
              </div>
            </div>
          </section>

          <section className="form-section">
            <h3>Access & Governance</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Access Group</label>
                <select defaultValue={operator?.accessGroup?.groupName}>
                  <option value="Administrators">Administrators</option>
                  <option value="Authors">Authors</option>
                  <option value="Users">Users</option>
                </select>
              </div>
              <div className="form-group">
                <label>Ruleset</label>
                <input type="text" defaultValue={operator?.rulesetName || 'Pega-Security'} disabled />
              </div>
              <div className="form-group">
                <label>Version</label>
                <input type="text" defaultValue={operator?.rulesetVersion || '01-01-01'} disabled />
              </div>
              <div className="form-group">
                <label>Status</label>
                <div className="toggle-group">
                  <input type="checkbox" defaultChecked={operator?.active ?? true} />
                  <span>Active</span>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default OperatorDesigner;
