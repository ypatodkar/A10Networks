import React from 'react';
import { Shield, AlertTriangle, BarChart2, MapPin, Sliders, Settings } from 'lucide-react';

const Sidebar = ({ activeView, setActiveView }) => {
    const navItems = [
        { id: "alerts", icon: AlertTriangle, label: "Live Alerts" },
        { id: "mitigation", icon: Shield, label: "Mitigation Actions" },
        { id: "attack", icon: Sliders, label: "ATT&CK Coverage" },
        { id: "enrichment", icon: MapPin, label: "Enrichment" },
        { id: "summary", icon: BarChart2, label: "Summary Dashboard" },
        { id: "settings", icon: Settings, label: "Settings / Logs" },
    ];
    return (
        <aside className="w-64 bg-gray-900/80 backdrop-blur-md border-r border-gray-800 flex flex-col p-4">
            <div className="flex items-center gap-2 mb-8">
                <Shield className="text-blue-500" size={32} />
                <h1 className="text-2xl font-bold text-white">A10 SOC</h1>
            </div>
            <nav className="flex flex-col gap-2">
                {navItems.map(item => (
                    <button
                        key={item.id}
                        onClick={() => setActiveView(item.id)}
                        className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${activeView === item.id ? 'bg-blue-500/20 text-blue-300' : 'text-gray-400 hover:bg-gray-700/50 hover:text-white'}`}
                    >
                        <item.icon size={20} />
                        <span className="font-medium">{item.label}</span>
                    </button>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;
