import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import SemanticFormRenderer from './SemanticFormRenderer';
import apiClient from '../core/apiClient';

/**
 * GenericRuleDesigner — Binds URL ruleType to RuleSchemas registry.
 * If schema exists → render SemanticFormRenderer.
 * If no schema (404) → fallback to raw JSON Editor.
 *
 * RuleFormWrapper header: Rule Name, Applies To, Version, Status.
 *
 * Requirements: C16.3, C16.5, C16.6
 */

// ── Fallback JSON Editor ──

function JsonEditorFallback({ data, onChange }) {
  const [text, setText] = useState(JSON.stringify(data || {}, null, 2));
  const [error, setError] = useState(null);

  useEffect(() => {
    setText(JSON.stringify(data || {}, null, 2));
  }, [data]);

  const handleChange = (e) => {
    const val = e.target.value;
    setText(val);
    try {
      const parsed = JSON.parse(val);
      setError(null);
      onChange(parsed);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex flex-col h-full p-5 max-w-5xl mx-auto w-full">
      <div className="mb-4 flex items-center gap-2">
        <span className="text-xl">🛠️</span>
        <h3 className="text-lg font-bold text-slate-800">JSON Editor</h3>
        <span className="text-xs text-slate-400">(No semantic schema available for this rule type)</span>
      </div>
      {error && (
        <div className="mb-3 px-3 py-2 bg-red-50 border-l-4 border-red-500 text-red-700 rounded text-sm font-mono">
          ⚠️ {error}
        </div>
      )}
      <div className="flex-1 rounded-lg overflow-hidden border border-slate-700 bg-[#1e1e1e] flex flex-col">
        <div className="flex items-center justify-between px-3 py-1.5 bg-[#2d2d2d] border-b border-[#404040]">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
          </div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#888]">Raw JSON</span>
        </div>
        <textarea
          className="flex-1 w-full p-4 font-mono text-sm bg-transparent text-[#d4d4d4] resize-none focus:outline-none"
          value={text}
          onChange={handleChange}
          spellCheck={false}
          placeholder="{ ... }"
        />
      </div>
    </div>
  );
}

// ── RuleFormWrapper — unified header for all rule editors ──

function RuleFormWrapper({ ruleType, ruleName, className: appliesTo, version, status, rulesetId, onSave, saving, children }) {
  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-hidden">
      {/* Header */}
      <header className="flex items-center justify-between px-5 py-3 bg-white border-b border-slate-200 shadow-sm shrink-0">
        <div className="flex items-center gap-3">
          <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-blue-50 text-blue-800">{ruleType}</span>
          <h2 className="text-lg font-bold text-slate-800">{appliesTo} • {ruleName}</h2>
          {version && <span className="text-xs font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">v{version}</span>}
          {status && (
            <span className={`text-xs font-semibold px-2 py-0.5 rounded ${
              status === 'AVAILABLE' ? 'bg-green-50 text-green-700' :
              status === 'CHECKED_IN' ? 'bg-blue-50 text-blue-700' :
              'bg-slate-100 text-slate-600'
            }`}>{status}</span>
          )}
        </div>
        <div className="flex items-center gap-3">
          {rulesetId && (
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-slate-400 uppercase">Ruleset</span>
              <span className="text-sm font-mono text-slate-700 bg-slate-100 px-2 py-0.5 rounded">{rulesetId}</span>
            </div>
          )}
          <button
            onClick={onSave}
            disabled={saving}
            className="px-4 py-1.5 text-sm font-semibold text-white bg-blue-600 rounded hover:bg-blue-700 disabled:opacity-50 shadow-sm"
          >
            {saving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}

// ── Main GenericRuleDesigner ──

export default function GenericRuleDesigner({ ruleTypeProp }) {
  const params = useParams();
  const ruleType = ruleTypeProp || params.ruleType;
  const className = params.className || '';
  const ruleName = params.ruleName || '';

  const [schema, setSchema] = useState(null);
  const [schemaLoading, setSchemaLoading] = useState(true);
  const [data, setData] = useState({ _schemaType: ruleType, _version: '1.0', attributes: {} });
  const [saving, setSaving] = useState(false);
  const [ruleMetadata, setRuleMetadata] = useState({ version: null, status: null, rulesetId: null });

  // Fetch schema from backend
  useEffect(() => {
    if (!ruleType) return;
    setSchemaLoading(true);
    apiClient.get(`/v1/ui/schemas/${ruleType}`)
      .then(res => { setSchema(res.data); })
      .catch(() => { setSchema(null); /* 404 → fallback to JSON editor */ })
      .finally(() => setSchemaLoading(false));
  }, [ruleType]);

  // Fetch existing rule data if editing
  useEffect(() => {
    if (!ruleType || !className || !ruleName) return;
    apiClient.get(`/v1/rules`, { params: { ruleType, appliesTo: className, name: ruleName, size: 1 } })
      .then(res => {
        const rule = res.data?.content?.[0] || res.data?.[0];
        if (rule) {
          setData(rule.content || rule);
          setRuleMetadata({ version: rule.version, status: rule.status, rulesetId: rule.rulesetName });
        }
      })
      .catch(() => { /* new rule — keep defaults */ });
  }, [ruleType, className, ruleName]);

  const handleSave = () => {
    setSaving(true);
    apiClient.post('/v1/rules', {
      ruleType,
      name: ruleName,
      appliesTo: className,
      content: data,
      tenantId: 'default-tenant',
    })
      .then(() => { /* saved */ })
      .catch(err => console.error('Save failed:', err))
      .finally(() => setSaving(false));
  };

  if (schemaLoading) {
    return (
      <div className="flex items-center justify-center w-full h-full bg-slate-50">
        <div className="text-slate-400 animate-pulse">Loading {ruleType} designer...</div>
      </div>
    );
  }

  return (
    <RuleFormWrapper
      ruleType={ruleType || 'Unknown'}
      ruleName={ruleName}
      className={className}
      version={ruleMetadata.version}
      status={ruleMetadata.status}
      rulesetId={ruleMetadata.rulesetId}
      onSave={handleSave}
      saving={saving}
    >
      {schema
        ? <SemanticFormRenderer schema={schema} data={data} onChange={setData} />
        : <JsonEditorFallback data={data} onChange={setData} />
      }
    </RuleFormWrapper>
  );
}

export { RuleFormWrapper, JsonEditorFallback };
