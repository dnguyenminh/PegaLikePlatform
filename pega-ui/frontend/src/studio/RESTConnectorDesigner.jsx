import React from 'react';
import { RuleDesignerShell } from './components/RuleDesignerShell';

const DEFAULT_PAYLOAD = {
  endpointUrl: '',
  httpMethod: 'GET',
  authentication: { authType: 'NONE', profileRef: '' },
  requestHeaders: {},
  timeoutMs: 10000,
  resilience: { retryCount: 3, circuitBreakerThreshold: 5 }
};

const HTTP_METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];
const AUTH_TYPES = ['NONE', 'BASIC', 'OAUTH2', 'API_KEY'];

const RESTConnectorEditor = ({ payload, setPayload }) => {
  const { endpointUrl, httpMethod, authentication = {}, requestHeaders = {}, timeoutMs, resilience = {} } = payload;
  const headerEntries = Object.entries(requestHeaders);

  const set = (field, value) => setPayload({ ...payload, [field]: value });
  const setAuth = (field, value) => set('authentication', { ...authentication, [field]: value });
  const setResilience = (field, value) => set('resilience', { ...resilience, [field]: value });

  const addHeader = () => set('requestHeaders', { ...requestHeaders, ['X-Header-' + (headerEntries.length + 1)]: '' });
  const updateHeader = (oldKey, newKey, newVal) => {
    const next = {};
    for (const [k, v] of Object.entries(requestHeaders)) {
      next[k === oldKey ? newKey : k] = k === oldKey ? newVal : v;
    }
    set('requestHeaders', next);
  };
  const removeHeader = (key) => {
    const next = { ...requestHeaders };
    delete next[key];
    set('requestHeaders', next);
  };

  const inputClass = 'w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white';
  const labelClass = 'block text-xs font-semibold text-slate-600 mb-1';
  const btnAdd = 'px-3 py-1.5 text-sm font-medium bg-white border border-slate-300 rounded shadow-sm hover:bg-slate-50';
  const thClass = 'px-3 py-2 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider';
  const tdClass = 'px-3 py-1.5 border-t border-slate-100';

  return (
    <div className="p-6 space-y-6" data-testid="rest-connector-designer-form">
      {/* Endpoint & Method */}
      <section className="grid grid-cols-[1fr_160px] gap-4">
        <div>
          <label className={labelClass}>Endpoint URL</label>
          <input data-testid="endpoint-url-input" className={inputClass} value={endpointUrl} onChange={e => set('endpointUrl', e.target.value)} placeholder="https://api.example.com/resource" />
        </div>
        <div>
          <label className={labelClass}>HTTP Method</label>
          <select data-testid="http-method-select" className={inputClass} value={httpMethod} onChange={e => set('httpMethod', e.target.value)}>
            {HTTP_METHODS.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
      </section>

      {/* Authentication */}
      <section>
        <h3 className="text-sm font-bold text-slate-700 mb-2">Authentication</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Auth Type</label>
            <select data-testid="auth-type-select" className={inputClass} value={authentication.authType} onChange={e => setAuth('authType', e.target.value)}>
              {AUTH_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          {authentication.authType !== 'NONE' && (
            <div>
              <label className={labelClass}>Profile Reference</label>
              <input className={inputClass} value={authentication.profileRef || ''} onChange={e => setAuth('profileRef', e.target.value)} placeholder="Auth profile ID" />
            </div>
          )}
        </div>
      </section>

      {/* Request Headers */}
      <section>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold text-slate-700">Request Headers</h3>
          <button data-testid="add-header-button" className={btnAdd} onClick={addHeader}>+ Add</button>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm" data-testid="headers-table">
            <thead className="bg-slate-50">
              <tr>
                <th className={thClass}>Header Name</th>
                <th className={thClass}>Value</th>
                <th className={thClass} style={{ width: 48 }}></th>
              </tr>
            </thead>
            <tbody>
              {headerEntries.map(([key, val]) => (
                <tr key={key} className="hover:bg-slate-50">
                  <td className={tdClass}>
                    <input className={inputClass} value={key} onChange={e => updateHeader(key, e.target.value, val)} />
                  </td>
                  <td className={tdClass}>
                    <input className={inputClass} value={val} onChange={e => updateHeader(key, key, e.target.value)} />
                  </td>
                  <td className={`${tdClass} text-center`}>
                    <button className="text-slate-400 hover:text-red-500" onClick={() => removeHeader(key)}>✕</button>
                  </td>
                </tr>
              ))}
              {headerEntries.length === 0 && (
                <tr><td colSpan={3} className="p-4 text-center text-slate-400 text-sm">No headers</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Timeout & Resilience */}
      <section>
        <h3 className="text-sm font-bold text-slate-700 mb-2">Timeout & Resilience</h3>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className={labelClass}>Timeout (ms)</label>
            <input data-testid="timeout-input" type="number" className={inputClass} value={timeoutMs} onChange={e => set('timeoutMs', Number(e.target.value))} />
          </div>
          <div>
            <label className={labelClass}>Retry Count</label>
            <input data-testid="retry-count-input" type="number" className={inputClass} value={resilience.retryCount} onChange={e => setResilience('retryCount', Number(e.target.value))} />
          </div>
          <div>
            <label className={labelClass}>Circuit Breaker Threshold</label>
            <input type="number" className={inputClass} value={resilience.circuitBreakerThreshold} onChange={e => setResilience('circuitBreakerThreshold', Number(e.target.value))} />
          </div>
        </div>
      </section>

      {/* Test Connection */}
      <section>
        <button data-testid="test-connection-button" className="px-4 py-2 text-sm font-semibold bg-emerald-600 text-white rounded shadow-sm hover:bg-emerald-700">
          ▶ Test Connection
        </button>
      </section>
    </div>
  );
};

export default function RESTConnectorDesigner() {
  return (
    <RuleDesignerShell
      ruleType="Rule-Connect-REST"
      defaultPayload={DEFAULT_PAYLOAD}
      renderUI={(payload, setPayload) => (
        <RESTConnectorEditor payload={payload} setPayload={setPayload} />
      )}
    />
  );
}
