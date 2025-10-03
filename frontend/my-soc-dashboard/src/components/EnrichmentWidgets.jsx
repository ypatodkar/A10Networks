import React from 'react';
import { MapPin, CheckCircle, XCircle } from 'lucide-react';
import { Card, CardHeader } from './ui';
import { geoIpData } from '../data';

const EnrichmentWidgets = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
            <CardHeader icon={MapPin} title="GeoIP Attack Origins" />
            <div className="h-96 bg-gray-900 rounded-lg relative overflow-hidden">
                {/* Simplified Map Visualization */}
                <img src="https://i.imgur.com/gXq2x3T.png" alt="World map" className="w-full h-full object-cover opacity-30"/>
                {Object.values(geoIpData).map((data, i) => {
                    const top = (90 - data.coords.lat) / 180 * 100;
                    const left = (180 + data.coords.lon) / 360 * 100;
                    return (
                        <div key={i} className="absolute group" style={{ top: `${top}%`, left: `${left}%`, transform: 'translate(-50%, -50%)' }}>
                            <div className="w-3 h-3 bg-red-500 rounded-full animate-ping-slow absolute opacity-75" style={{ animationDuration: `${2 + data.attacks}s`}}></div>
                            <div className="w-3 h-3 bg-red-600 rounded-full border-2 border-red-300"></div>
                            <div className="hidden group-hover:block absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs rounded py-1 px-2 whitespace-nowrap shadow-lg">
                                {data.country} ({data.attacks} attacks)
                            </div>
                        </div>
                    )
                })}
            </div>
        </Card>
        <Card>
            <CardHeader icon={CheckCircle} title="VirusTotal / Enrichment" />
            <div className="space-y-4">
                 <div className="p-4 bg-gray-800/80 rounded-lg">
                    <p className="font-mono text-blue-400">198.51.100.23</p>
                    <div className="flex items-center gap-4 mt-2">
                        <span className="flex items-center gap-1 text-red-400"><XCircle size={16}/> 15 Malicious</span>
                        <span className="flex items-center gap-1 text-green-400"><CheckCircle size={16}/> 3 Harmless</span>
                    </div>
                    <a href="#" className="text-blue-400 hover:underline text-sm mt-2 block">View full VT Report</a>
                 </div>
                 <div className="p-4 bg-gray-800/80 rounded-lg">
                    <p className="font-mono text-gray-400">domain: evil-corp.xyz</p>
                     <p className="text-gray-500 mt-1">Tag cloud: phishing, malware, c2</p>
                    <a href="#" className="text-blue-400 hover:underline text-sm mt-2 block">View full VT Report</a>
                 </div>
            </div>
        </Card>
    </div>
);

export default EnrichmentWidgets;
