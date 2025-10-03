import React from 'react';
import { Sliders } from 'lucide-react';
import { Card, CardHeader } from './ui';
import { attAndCkTechniques } from '../data';

const AttAndCkCoverage = () => (
    <Card>
        <CardHeader icon={Sliders} title="MITRE ATT&CK Coverage" />
        <div className="space-y-4">
            {Object.entries(attAndCkTechniques).map(([tactic, techniques]) => (
                <div key={tactic}>
                    <h3 className="text-md font-semibold text-blue-300 mb-2">{tactic}</h3>
                    <div className="flex flex-wrap gap-2">
                        {techniques.length > 0 ? techniques.map(techId => (
                            <span key={techId} className="px-3 py-1 bg-red-800/70 text-red-200 border border-red-600 rounded-md text-sm cursor-pointer hover:bg-red-700/70">
                                {techId}
                            </span>
                        )) : (
                           <span className="text-gray-500 text-sm">No techniques detected.</span>
                        )}
                    </div>
                </div>
            ))}
        </div>
    </Card>
);

export default AttAndCkCoverage;
