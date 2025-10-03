import React from 'react';
import { XCircle, CheckCircle } from 'lucide-react';
import { StatusChip } from './ui';
import { geoIpData } from '../data';

const AlertDetailDrawer = ({ alert, onClose }) => {
    if (!alert) return null;
    const geo = geoIpData[alert.src_ip];

    return (
        <div className="fixed inset-0 bg-black/60 z-10" onClick={onClose}>
            <div className="fixed right-0 top-0 h-full w-1/3 bg-gray-900 border-l border-gray-700 p-6 shadow-2xl animate-slide-in" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold text-white">Alert Details</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-white"><XCircle /></button>
                </div>
                
                <div className="space-y-4 text-gray-300">
                    <p><strong>Timestamp:</strong> {new Date(alert.timestamp).toLocaleString()}</p>
                    <p><strong>Source IP:</strong> <span className="font-mono text-blue-400">{alert.src_ip}</span></p>
                    <p><strong>Attack Class:</strong> {alert.attack_class}</p>
                    <p><strong>ATT&CK Technique:</strong> {alert.technique.id} - {alert.technique.name}</p>
                    <p><strong>Confidence:</strong> {alert.confidence}%</p>
                    <p><strong>Status:</strong> <StatusChip status={alert.status} /></p>
                    
                    <div className="pt-4 border-t border-gray-700">
                        <h4 className="font-semibold text-lg text-white mb-2">Enrichment</h4>
                        <div className="p-4 bg-gray-800 rounded-lg">
                            <p><strong>GeoIP:</strong> {geo ? `${geo.country}` : 'Unknown'}</p>
                            <p><strong>VirusTotal Reputation:</strong></p>
                            <div className="flex items-center gap-4 mt-2">
                                <span className="flex items-center gap-1 text-red-400"><XCircle size={16}/> 15 Malicious</span>
                                <span className="flex items-center gap-1 text-green-400"><CheckCircle size={16}/> 3 Harmless</span>
                            </div>
                            <a href="#" className="text-blue-400 hover:underline text-sm mt-2 block">View full VT Report</a>
                        </div>
                    </div>

                     <div className="pt-4 border-t border-gray-700">
                        <h4 className="font-semibold text-lg text-white mb-2">Raw Flow</h4>
                        <pre className="text-xs bg-gray-800 p-3 rounded-lg overflow-x-auto font-mono">
                            {`{\n  "timestamp": "${alert.timestamp}",\n  "src_ip": "${alert.src_ip}",\n  "dst_ip": "10.0.1.5",\n  "protocol": "TCP",\n  "src_port": 54321,\n  "dst_port": 443,\n  "payload": "GET /exploit.php?cmd=... HTTP/1.1"\n}`}
                        </pre>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AlertDetailDrawer;
