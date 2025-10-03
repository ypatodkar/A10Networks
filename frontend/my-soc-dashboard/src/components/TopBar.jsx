import React from 'react';
import { Search, Server } from 'lucide-react';

const TopBar = () => (
    <header className="h-16 bg-gray-900/80 backdrop-blur-md border-b border-gray-800 flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-green-400">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>CONNECTED</span>
            </div>
            <div className="text-sm text-gray-400">|</div>
            <div className="flex items-center gap-2 text-sm text-yellow-400">
                <Server size={16} />
                <span>MOCK MODE</span>
            </div>
        </div>
        <div className="flex items-center gap-4">
            <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input type="text" placeholder="Search IP, Technique, Keyword..." className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-sm text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors">
                Export
            </button>
        </div>
    </header>
);

export default TopBar;
