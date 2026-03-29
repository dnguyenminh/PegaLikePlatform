import React, { useEffect, useState } from 'react';

/**
 * System Status Banner (GAP-115).
 * Displays a warning banner when system components are degraded.
 */
export default function SystemStatusBanner() {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    fetch('/api/v1/system/status')
      .then(r => r.json())
      .then(setStatus)
      .catch(() => {});
  }, []);

  if (!status || status.status === 'OPERATIONAL') return null;

  return (
    <div style={{
      background: status.status === 'DEGRADED' ? '#fff3cd' : '#f8d7da',
      color: status.status === 'DEGRADED' ? '#856404' : '#721c24',
      padding: '8px 16px', textAlign: 'center', fontSize: 14
    }}>
      ⚠️ System Status: {status.status}
      {status.degradedComponents?.map((c, i) => (
        <span key={i}> — {c.name}: {c.message}</span>
      ))}
    </div>
  );
}
