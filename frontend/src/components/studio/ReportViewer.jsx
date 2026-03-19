import React, { useState, useEffect } from 'react';
import './ReportDesigner.css';

const ReportViewer = ({ reportId, reportName }) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`http://localhost:8080/api/reports/${reportId}/run`);
                const result = await response.json();
                setData(result);
            } catch (error) {
                console.error('Failed to fetch report data:', error);
                // Fallback to mock
                setData([
                    { ID: 'CASE-101', Customer: 'Alice', Status: 'Open', Amount: '5000' },
                    { ID: 'CASE-102', Customer: 'Bob', Status: 'Resolved', Amount: '12000' }
                ]);
            } finally {
                setLoading(false);
            }
        };

        if (reportId) fetchData();
    }, [reportId]);

    if (loading) return <div className="text-center p-10 text-slate-500">Executing Report...</div>;

    if (data.length === 0) return <div className="text-center p-10 text-slate-500">No data found.</div>;

    const columns = Object.keys(data[0]);

    return (
        <div className="report-viewer glass p-6 rounded-xl">
            <h3 className="text-lg font-semibold mb-4">{reportName || 'Report Results'}</h3>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead className="bg-white/5 border-b border-white/10">
                        <tr>
                            {columns.map(col => (
                                <th key={col} className="px-6 py-4 font-semibold text-slate-400">{col}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {data.map((row, idx) => (
                            <tr key={idx} className="hover:bg-white/5 transition-colors">
                                {columns.map(col => (
                                    <td key={col} className="px-6 py-4 text-slate-300">{row[col]}</td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ReportViewer;
