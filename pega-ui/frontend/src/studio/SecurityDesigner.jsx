import React, { useState, useEffect } from 'react';
import './SecurityDesigner.css';
import { 
  Users, 
  Shield, 
  Lock, 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  CheckCircle, 
  XCircle,
  Eye,
  Trash2,
  Edit
} from 'lucide-react';

const SecurityDesigner = () => {
  const [activeTab, setActiveTab] = useState('operators');
  const [operators, setOperators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchOperators();
  }, []);

  const fetchOperators = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:8080/api/security/operators');
      if (response.ok) {
        const data = await response.json();
        setOperators(data);
      }
    } catch (error) {
      console.error('Error fetching operators:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderOperators = () => (
    <div className="security-content-area">
      <div className="security-header">
        <div className="header-left">
          <h2>Operators</h2>
          <span className="count-badge">{operators.length} users</span>
        </div>
        <div className="header-right">
          <div className="search-box">
            <Search size={18} />
            <input 
              type="text" 
              placeholder="Search operators..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="icon-btn">
            <Filter size={18} />
          </button>
          <button className="primary-btn">
            <Plus size={18} />
            <span>Create Operator</span>
          </button>
        </div>
      </div>

      <div className="security-table-container">
        <table className="security-table">
          <thead>
            <tr>
              <th>Operator ID</th>
              <th>Full Name</th>
              <th>Access Group</th>
              <th>Status</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="5" className="text-center">Loading operators...</td></tr>
            ) : operators.length === 0 ? (
              <tr><td colSpan="5" className="text-center">No operators found.</td></tr>
            ) : (
              operators.filter(op => 
                op.operatorId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                `${op.firstName} ${op.lastName}`.toLowerCase().includes(searchTerm.toLowerCase())
              ).map((op) => (
                <tr key={op.operatorId}>
                  <td>
                    <div className="operator-id-cell">
                      <div className="avatar-small">
                        {op.firstName.charAt(0)}{op.lastName.charAt(0)}
                      </div>
                      <span>{op.operatorId}</span>
                    </div>
                  </td>
                  <td>{op.firstName} {op.lastName}</td>
                  <td>
                    <span className="access-group-tag">
                      {op.accessGroup ? op.accessGroup.groupName : 'N/A'}
                    </span>
                  </td>
                  <td>
                    <div className={`status-pill ${op.active ? 'active' : 'inactive'}`}>
                      {op.active ? <CheckCircle size={14} /> : <XCircle size={14} />}
                      <span>{op.active ? 'Active' : 'Inactive'}</span>
                    </div>
                  </td>
                  <td className="text-right">
                    <div className="action-row">
                      <button className="icon-btn-sm" title="View"><Eye size={16} /></button>
                      <button className="icon-btn-sm" title="Edit"><Edit size={16} /></button>
                      <button className="icon-btn-sm delete" title="Delete"><Trash2 size={16} /></button>
                      <button className="icon-btn-sm"><MoreVertical size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="security-designer-container">
      <div className="security-sidebar">
        <div className="sidebar-brand">
          <Shield size={24} color="#00d1ff" />
          <span>Security</span>
        </div>
        <nav className="security-nav">
          <button 
            className={`nav-item ${activeTab === 'operators' ? 'active' : ''}`}
            onClick={() => setActiveTab('operators')}
          >
            <Users size={20} />
            <span>Operators</span>
          </button>
          <button 
            className={`nav-item ${activeTab === 'groups' ? 'active' : ''}`}
            onClick={() => setActiveTab('groups')}
          >
            <Shield size={20} />
            <span>Access Groups</span>
          </button>
          <button 
            className={`nav-item ${activeTab === 'roles' ? 'active' : ''}`}
            onClick={() => setActiveTab('roles')}
          >
            <Lock size={20} />
            <span>Access Roles</span>
          </button>
        </nav>
      </div>

      <main className="security-main">
        {activeTab === 'operators' && renderOperators()}
        {activeTab === 'groups' && <div className="placeholder-view">Access Groups Management (Coming Soon)</div>}
        {activeTab === 'roles' && <div className="placeholder-view">Access Roles Management (Coming Soon)</div>}
      </main>
    </div>
  );
};

export default SecurityDesigner;
