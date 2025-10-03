import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { Card, CardHeader, StatusChip, ConfidenceBar } from './ui';

const LiveAlerts = ({ alerts, setSelectedAlert }) => (
    <Card className="flex-grow">
        <CardHeader icon={AlertTriangle} title="Live Alerts Feed" />
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-300">
                <thead className="text-xs text-gray-400 uppercase bg-gray-700/50">
                    <tr>
                        <th scope="col" className="px-4 py-3">Timestamp</th>
                        <th scope="col" className="px-4 py-3">Source IP</th>
                        <th scope="col" className="px-4 py-3">Attack Class</th>
                        <th scope="col" className="px-4 py-3">ATT&CK Technique</th>
                        <th scope="col" className="px-4 py-3">Confidence</th>
                        <th scope="col" className="px-4 py-3">Status</th>
                    </tr>
                </thead>
                <tbody>
                    {alerts.map(alert => (
                        <tr key={alert.id} onClick={() => setSelectedAlert(alert)} className="border-b border-gray-700 hover:bg-gray-700/50 cursor-pointer animate-fade-in">
                            <td className="px-4 py-3">{new Date(alert.timestamp).toLocaleTimeString()}</td>
                            <td className="px-4 py-3 font-mono">{alert.src_ip}</td>
                            <td className="px-4 py-3">{alert.attack_class}</td>
                            <td className="px-4 py-3">{alert.technique.id} - {alert.technique.name}</td>
                            <td className="px-4 py-3 flex items-center gap-2">
                                <ConfidenceBar value={alert.confidence} />
                                <span>{alert.confidence}%</span>
                            </td>
                            <td className="px-4 py-3">
                                <StatusChip status={alert.status} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </Card>
);

export default LiveAlerts;
