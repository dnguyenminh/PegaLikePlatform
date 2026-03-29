import React, { useState } from 'react';
import './AdvancedAnalytics.css';

const AdvancedAnalytics = () => {
    const [timeRange, setTimeRange] = useState('7d');

    const stats = [
        { label: 'Avg Cycle Time', value: '4.2 days', trend: '-15%', positive: true },
        { label: 'Process Bottleneck', value: 'Approval Step', sub: 'High Latency' },
        { label: 'Resource Load', value: '88%', trend: '+5%', positive: false },
        { label: 'SLA Success Rate', value: '94.2%', trend: '+2.1%', positive: true },
    ];

    const rootCauses = [
        { category: 'Data Integration', impact: 45, color: '#8b5cf6' },
        { category: 'Human Latency', impact: 30, color: '#3b82f6' },
        { category: 'Rule Complexity', impact: 15, color: '#db2777' },
        { category: 'System Downtime', impact: 10, color: '#64748b' },
    ];

    return (
        <div className="advanced-analytics animate-in fade-in duration-500">
            <header className="module-header flex justify-between items-end mb-8">
                <div>
                    <h2 className="text-3xl font-bold text-white mb-2">Advanced SLA Analytics</h2>
                    <p className="text-slate-500 text-lg font-light">Deep-dive root cause analysis and predictive performance</p>
                </div>
                <div className="flex space-x-2 glass p-1.5 rounded-xl border border-white/5">
                    {['24h', '7d', '30d', '90d'].map(range => (
                        <button 
                            key={range}
                            onClick={() => setTimeRange(range)}
                            className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${
                                timeRange === range ? 'bg-premium-accent text-white shadow-lg shadow-premium-accent/20' : 'text-slate-400 hover:text-white'
                            }`}
                        >
                            {range}
                        </button>
                    ))}
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8 text-left">
                {stats.map((stat, idx) => (
                    <div key={idx} className="premium-card p-6 border-white/5 bg-slate-900/40">
                        <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-3">{stat.label}</p>
                        <h3 className="text-3xl font-black text-white mb-1">{stat.value}</h3>
                        {stat.trend && (
                            <p className={`text-xs font-bold ${stat.positive ? 'text-emerald-400' : 'text-rose-400'}`}>
                                {stat.trend} <span className="text-slate-600 ml-1 font-normal text-[10px]">vs prev. period</span>
                            </p>
                        )}
                        {stat.sub && <p className="text-xs text-amber-400 font-bold">{stat.sub}</p>}
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
                <div className="lg:col-span-2 premium-card p-8 border-white/5 min-h-[400px] flex flex-col">
                    <div className="flex justify-between items-center mb-8 text-left">
                        <h3 className="text-xl font-bold text-white">Performance Prediction</h3>
                        <div className="flex space-x-4 italic text-xs text-slate-500">
                           <span className="flex items-center"><i className="w-2 h-2 rounded-full bg-premium-accent mr-2"></i> Historical</span>
                           <span className="flex items-center"><i className="w-2 h-2 rounded-full bg-slate-600 mr-2 border border-dashed border-white/20"></i> Predicted</span>
                        </div>
                    </div>
                    <div className="flex-1 flex items-end space-x-4 px-4 pb-4">
                        {[40, 65, 55, 80, 70, 95, 85, 100, 90, 110, 120, 105].map((val, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center group">
                                <div 
                                    className={`w-full rounded-t-lg transition-all duration-500 group-hover:brightness-125 ${i > 8 ? 'bg-slate-700/50 border border-dashed border-white/20' : 'bg-gradient-to-t from-premium-accent/20 to-premium-accent'}`}
                                    style={{ height: `${val * 2}px` }}
                                ></div>
                                <span className="text-[10px] text-slate-600 mt-3 font-bold">{i + 1} Mar</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="premium-card p-8 border-white/5 flex flex-col text-left">
                    <h3 className="text-xl font-bold text-white mb-8">Root Cause Impact</h3>
                    <div className="flex-1 space-y-8">
                        {rootCauses.map((cause, idx) => (
                            <div key={idx} className="space-y-3">
                                <div className="flex justify-between text-sm font-bold">
                                    <span className="text-slate-400">{cause.category}</span>
                                    <span className="text-white">{cause.impact}%</span>
                                </div>
                                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden border border-white/5">
                                    <div 
                                        className="h-full rounded-full transition-all duration-1000"
                                        style={{ width: `${cause.impact}%`, backgroundColor: cause.color, boxShadow: `0 0 10px ${cause.color}44` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="mt-8 w-full py-3 glass rounded-xl text-xs font-black uppercase tracking-widest text-slate-400 hover:text-white hover:border-premium-accent transition-all">
                        Generate full report
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdvancedAnalytics;
