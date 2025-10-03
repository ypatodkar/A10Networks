import React from 'react';

export const Card = ({ children, className = "" }) => (
    <div className={`bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-lg shadow-lg p-4 ${className}`}>
        {children}
    </div>
);

export const CardHeader = ({ children, icon: Icon, title }) => (
    <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
            <Icon className="text-blue-400" size={20} />
            <h2 className="text-lg font-semibold text-gray-200">{title}</h2>
        </div>
        {children}
    </div>
);

export const StatusChip = ({ status }) => {
    const styles = {
        "Mitigated": "bg-green-500/20 text-green-400 border-green-500/30",
        "In Progress": "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
        "Ignored": "bg-gray-500/20 text-gray-400 border-gray-500/30",
    };
    return <span className={`px-2 py-1 text-xs font-medium rounded-full border ${styles[status]}`}>{status}</span>;
};

export const ConfidenceBar = ({ value }) => {
    const color = value > 90 ? 'bg-red-500' : value > 75 ? 'bg-orange-500' : 'bg-yellow-500';
    return (
        <div className="w-24 bg-gray-700 rounded-full h-2.5">
            <div className={`${color} h-2.5 rounded-full`} style={{ width: `${value}%` }}></div>
        </div>
    );
};
