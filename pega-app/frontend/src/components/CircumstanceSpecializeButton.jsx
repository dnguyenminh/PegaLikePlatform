import React, { useState } from 'react';

/**
 * "Specialize by Circumstance" button + "Circumstanced" badge (Task 38.3).
 */
export default function CircumstanceSpecializeButton({ ruleId, onSpecialize }) {
  const [isCircumstanced, setIsCircumstanced] = useState(false);
  const [showDialog, setShowDialog] = useState(false);

  const handleSpecialize = (type) => {
    setShowDialog(false);
    setIsCircumstanced(true);
    onSpecialize?.({ ruleId, circumstanceType: type });
  };

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      {isCircumstanced && (
        <span style={{ background: '#e3f2fd', color: '#1565c0', padding: '2px 8px',
          borderRadius: 12, fontSize: 12, fontWeight: 600 }}>
          Circumstanced
        </span>
      )}
      <button onClick={() => setShowDialog(!showDialog)}
        style={{ padding: '6px 12px', border: '1px solid #ccc', borderRadius: 4,
          cursor: 'pointer', background: '#fff' }}>
        Specialize by Circumstance
      </button>
      {showDialog && (
        <div style={{ position: 'absolute', background: '#fff', border: '1px solid #ddd',
          borderRadius: 8, padding: 12, boxShadow: '0 2px 8px rgba(0,0,0,.15)', zIndex: 10 }}>
          <div style={{ fontWeight: 600, marginBottom: 8 }}>Select Type</div>
          {['Property', 'Date Range', 'Template'].map(type => (
            <button key={type} onClick={() => handleSpecialize(type.toLowerCase())}
              style={{ display: 'block', width: '100%', padding: '6px 12px', marginBottom: 4,
                border: '1px solid #eee', borderRadius: 4, cursor: 'pointer' }}>
              {type}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
