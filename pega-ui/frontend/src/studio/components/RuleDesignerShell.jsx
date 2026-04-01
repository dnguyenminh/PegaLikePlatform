import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useGetRule, useSaveRule } from '../../api/useRuleApi';

/**
 * Universal Shell for all 158 Rule Meta-Model Designers.
 * Handles extracting the ID compound key (className, ruleName), loading JSON payload from the API Gateway,
 * injecting it into the specific Designer form via render props, and providing a unified Save mechanism.
 */
export const RuleDesignerShell = ({ ruleType, defaultPayload, renderUI }) => {
    const { className, ruleName } = useParams();
    const [searchParams] = useSearchParams();
    const rulesetId = searchParams.get('rulesetId') || 'Default:01-01-01';

    const { data: serverRule, isLoading, error } = useGetRule(ruleType, className, ruleName, rulesetId);
    const saveMutation = useSaveRule();

    const [payload, setPayload] = useState(defaultPayload);

    useEffect(() => {
        if (serverRule && serverRule.content) {
            // Restore actual saved JSON payload
            setPayload(serverRule.content);
        }
    }, [serverRule]);

    const handleSave = () => {
        saveMutation.mutate({
            rulesetId,
            className,
            ruleName,
            ruleType,
            content: payload,
            tenantId: 'default-tenant' // Can optionally be pulled from useAuthStore
        });
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center w-full h-full bg-slate-50">
                <div className="text-lg font-medium text-slate-400 animate-pulse">Loading {ruleType} Designer...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center w-full h-full bg-slate-50">
                <div className="text-red-500 bg-red-50 px-6 py-4 rounded-lg border border-red-200">
                    <h3 className="font-bold">Failed to load rule</h3>
                    <p>{error.message}</p>
                </div>
            </div>
        );
    }

    const isNew = !serverRule;

    return (
        <div className="flex flex-col h-full bg-slate-50 overflow-hidden">
            {/* Unified Top Toolbar / Header */}
            <header className="flex items-center justify-between px-6 py-3 bg-white border-b border-slate-200 shadow-sm z-10 shrink-0">
                <div className="flex items-center gap-4">
                    <span style={{ backgroundColor: '#ebf4ff', color: '#1e40af' }} className="px-3 py-1 text-xs font-bold rounded-full">
                        {ruleType}
                    </span>
                    <h2 className="text-xl font-bold text-slate-800 tracking-tight">
                        {className} • {ruleName}
                    </h2>
                    {isNew && <span className="text-sm font-semibold text-emerald-600 px-2 py-0.5 bg-emerald-50 rounded border border-emerald-100">Draft</span>}
                    {saveMutation.isSuccess && !saveMutation.isPending && (
                       <span className="text-sm font-semibold text-green-600 transition-opacity">✓ Saved</span>
                    )}
                </div>
                
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Ruleset</span>
                        <span className="text-sm font-mono text-slate-700 font-medium bg-slate-100 px-2 py-1 rounded">{rulesetId}</span>
                    </div>
                    
                    <button 
                        data-testid="save-button"
                        onClick={handleSave}
                        disabled={saveMutation.isPending}
                        style={{ backgroundColor: '#2563eb' }}
                        className="px-5 py-2 text-sm font-semibold text-white transition-opacity rounded-md hover:opacity-90 disabled:opacity-50 shadow-sm"
                    >
                        {saveMutation.isPending ? 'Saving...' : 'Save'}
                    </button>
                    
                    <button className="p-2 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-100">
                        {/* More Actions dots mock */}
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
                    </button>
                </div>
            </header>

            {/* Dynamic Rule Designer View injection */}
            <main className="flex-1 overflow-auto relative">
                {renderUI(payload, setPayload)}
            </main>
        </div>
    );
};
