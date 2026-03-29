import React, { useState, useEffect } from 'react';
import { RuleDesignerShell } from './components/RuleDesignerShell';
import { SemanticFormRenderer } from './components/SemanticFormRenderer';
import { SCHEMA_REGISTRY } from './schemas/RuleSchemas';
import { useParams } from 'react-router-dom';

const GenericJsonEditor = ({ payload, setPayload }) => {
    const [jsonStr, setJsonStr] = useState(JSON.stringify(payload, null, 2));
    const [error, setError] = useState(null);

    // Sync local text when parent payload gets updated (e.g. from Server fetch load)
    useEffect(() => {
        setJsonStr(JSON.stringify(payload, null, 2));
    }, [payload]);

    const handleTextChange = (e) => {
        const val = e.target.value;
        setJsonStr(val);
        try {
            const parsed = JSON.parse(val);
            setError(null);
            setPayload(parsed);
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="flex flex-col h-full bg-slate-50 p-6 max-w-5xl mx-auto w-full">
            <div className="mb-6 flex flex-col gap-1">
                <div className="flex items-center gap-3">
                    <span className="text-2xl">🛠️</span>
                    <h3 className="text-xl font-bold text-slate-800 tracking-tight">Universal JSON Configurator</h3>
                </div>
                <p className="text-sm text-slate-500 ml-10">
                    A raw schema fallback editor for rule types without a specialized visual designer.
                </p>
            </div>
            
            {error && (
                <div className="mb-4 px-4 py-3 bg-red-50 border-l-4 border-red-500 text-red-700 rounded shadow-sm text-sm font-mono flex items-start gap-3">
                    <span className="text-red-500 text-lg">⚠️</span>
                    <div className="flex flex-col gap-1 mt-0.5">
                        <strong className="font-bold uppercase text-[10px] tracking-wider text-red-800">JSON Syntax Error</strong>
                        <span>{error}</span>
                    </div>
                </div>
            )}
            
            <div className="flex-1 relative rounded-xl overflow-hidden shadow-lg border border-slate-700 bg-[#1e1e1e] flex flex-col">
                <div className="flex items-center justify-between px-4 py-2 bg-[#2d2d2d] border-b border-[#404040]">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#888888]">Raw Format</span>
                </div>
                <textarea
                    className={`flex-1 w-full p-4 font-mono text-[13px] leading-relaxed bg-transparent text-[#d4d4d4] resize-none focus:outline-none transition-all ${error ? 'bg-red-900/10' : ''}`}
                    value={jsonStr}
                    onChange={handleTextChange}
                    spellCheck={false}
                    placeholder="{ ... }"
                />
            </div>
        </div>
    );
};

const GenericRuleDesigner = ({ ruleTypeProp }) => {
    // Extract ruleType from URL (e.g. /generic/Rule-Admin-System-Settings/MyClass/MySetting)
    const params = useParams();
    const ruleType = ruleTypeProp || params.ruleType;
    
    // Base skeleton
    const defaultPayload = {
        _schemaType: ruleType,
        _version: "1.0",
        attributes: {}
    };

    const schema = SCHEMA_REGISTRY[ruleType];

    return (
        <RuleDesignerShell 
            ruleType={ruleType || "Unknown"}
            defaultPayload={defaultPayload}
            renderUI={(payload, setPayload) => {
                if (schema) {
                    return <SemanticFormRenderer schema={schema} payload={payload} setPayload={setPayload} />;
                }
                return <GenericJsonEditor payload={payload} setPayload={setPayload} />;
            }}
        />
    );
};

export default GenericRuleDesigner;
