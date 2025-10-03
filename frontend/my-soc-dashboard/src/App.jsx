import React, { useState, useEffect, useCallback } from 'react';
import { mockAlerts } from './data.js';

import Sidebar from './components/Sidebar.jsx';
import TopBar from './components/TopBar.jsx';
import LiveAlerts from './components/LiveAlerts.jsx';
import AlertDetailDrawer from './components/AlertDetailDrawer.jsx';
import MitigationActions from './components/MitigationActions.jsx';
import AttAndCkCoverage from './components/AttAndCkCoverage.jsx';
import EnrichmentWidgets from './components/EnrichmentWidgets.jsx';
import SummaryDashboard from './components/SummaryDashboard.jsx';

export default function App() {
    const [activeView, setActiveView] = useState("alerts");
    const [currentAlerts, setCurrentAlerts] = useState(mockAlerts.slice(0, 3));
    const [selectedAlert, setSelectedAlert] = useState(null);

    useEffect(() => {
        // Simulate live alert feed
        const interval = setInterval(() => {
            setCurrentAlerts(prev => {
                const nextIndex = prev.length % mockAlerts.length;
                const newAlert = { ...mockAlerts[nextIndex], id: Date.now(), timestamp: new Date().toISOString() };
                const updatedAlerts = [newAlert, ...prev];
                return updatedAlerts.slice(0, 10); // Keep the list from growing too long
            });
        }, 5000); // Add a new alert every 5 seconds

        return () => clearInterval(interval);
    }, []);

    const renderContent = useCallback(() => {
        switch (activeView) {
            case "alerts":
                return <LiveAlerts alerts={currentAlerts} setSelectedAlert={setSelectedAlert} />;
            case "mitigation":
                return <MitigationActions />;
            case "attack":
                return <AttAndCkCoverage />;
            case "enrichment":
                return <EnrichmentWidgets />;
            case "summary":
                return <SummaryDashboard />;
            default:
                return <div className="p-6 text-white">Coming Soon...</div>;
        }
    }, [activeView, currentAlerts]);

    return (
        <div className="bg-gray-900 text-gray-100 font-sans flex h-screen w-full overflow-hidden" style={{backgroundImage: 'radial-gradient(circle at top right, rgb(29, 78, 216, 0.15), transparent), radial-gradient(circle at bottom left, rgb(5, 150, 105, 0.1), transparent)'}}>
            <Sidebar activeView={activeView} setActiveView={setActiveView} />
            <main className="flex-1 flex flex-col">
                <TopBar />
                <div className="p-6 flex-1 overflow-y-auto">
                    {renderContent()}
                </div>
            </main>
            <AlertDetailDrawer alert={selectedAlert} onClose={() => setSelectedAlert(null)} />

            {/* CSS for animations can be moved to index.css, but kept here for simplicity */}
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
                
                @keyframes slide-in {
                    from { transform: translateX(100%); }
                    to { transform: translateX(0); }
                }
                .animate-slide-in { animation: slide-in 0.3s ease-out forwards; }

                @keyframes ping-slow {
                    75%, 100% {
                        transform: scale(2);
                        opacity: 0;
                    }
                }
                .animate-ping-slow { animation: ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite; }
            `}</style>
        </div>
    );
}

