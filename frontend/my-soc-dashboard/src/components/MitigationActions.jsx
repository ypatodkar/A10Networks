import React from 'react';
import { Shield, Zap, Clock } from 'lucide-react';
import { Card, CardHeader } from './ui';
import { mockMitigations } from '../data';

const MitigationActions = () => (
    <Card>
        <CardHeader icon={Shield} title="Mitigation Actions" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockMitigations.map(m => (
                <div key={m.id} className={`p-4 rounded-lg border ${m.status === 'Active' ? 'bg-blue-900/50 border-blue-700' : 'bg-gray-700/50 border-gray-600'}`}>
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                            <Zap size={20} className={m.status === 'Active' ? 'text-blue-400' : 'text-gray-500'} />
                            <span className="font-bold text-lg text-white font-mono">{m.ip}</span>
                        </div>
                         <span className={`text-xs font-semibold px-2 py-1 rounded-full ${m.status === 'Active' ? 'bg-blue-500/20 text-blue-300' : 'bg-gray-500/20 text-gray-400'}`}>{m.status}</span>
                    </div>
                    <p className="text-sm text-gray-300"><strong>Reason:</strong> {m.reason}</p>
                    <p className="text-sm text-gray-400"><strong>Confidence:</strong> {m.confidence}%</p>
                    <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                           <Clock size={12} /> TTL: {m.ttl}
                        </div>
                        {m.status === 'Active' && 
                            <button className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded hover:bg-red-500/40">Revert</button>
                        }
                    </div>
                </div>
            ))}
        </div>
    </Card>
);

export default MitigationActions;
