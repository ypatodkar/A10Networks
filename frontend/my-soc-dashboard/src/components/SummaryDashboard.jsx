import React from 'react';
import { BarChart2, Shield } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Card, CardHeader } from './ui.jsx';
import { summaryData, PIE_COLORS } from '../data.js';


const SummaryDashboard = () => (
    <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center">
                <h3 className="text-gray-400 text-sm font-medium">Total Alerts</h3>
                <p className="text-4xl font-bold text-white mt-2">1,287</p>
            </Card>
            <Card className="text-center">
                <h3 className="text-gray-400 text-sm font-medium">% Blocked</h3>
                <p className="text-4xl font-bold text-green-400 mt-2">94%</p>
            </Card>
            <Card className="text-center">
                <h3 className="text-gray-400 text-sm font-medium">Mean Time to Mitigation</h3>
                <p className="text-4xl font-bold text-white mt-2">1.2s</p>
            </Card>
             <Card className="text-center">
                <h3 className="text-gray-400 text-sm font-medium">False Positives</h3>
                <p className="text-4xl font-bold text-yellow-400 mt-2">2%</p>
            </Card>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
             <Card className="lg:col-span-3">
                <CardHeader icon={BarChart2} title="Alerts by Technique" />
                <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={summaryData.alertsByTechnique} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
                            <Legend wrapperStyle={{fontSize: "14px"}} />
                            <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </Card>
            <Card className="lg:col-span-2">
                 <CardHeader icon={Shield} title="Actions Taken" />
                <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={summaryData.actionsTaken}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                                nameKey="name"
                                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                            >
                                {summaryData.actionsTaken.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </Card>
        </div>
    </div>
);

export default SummaryDashboard;

