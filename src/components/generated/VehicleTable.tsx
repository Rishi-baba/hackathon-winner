import { type Vehicle, MOCK_VEHICLES } from '../../data/vehicles';
import { cn } from '../../lib/utils';
import { AlertTriangle, CheckCircle, Wrench, Navigation } from 'lucide-react';

export const VehicleTable = () => {
    return (
        <div className="border border-military-700 rounded-lg bg-military-900/50 overflow-hidden">
            <div className="px-6 py-4 border-b border-military-700 flex justify-between items-center bg-military-900">
                <h3 className="font-display font-bold text-white tracking-wider">UNIT ASSET LIST</h3>
                <div className="text-xs font-mono text-military-400">SYNCED: 14:02Z</div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-military-950 text-military-400 font-mono text-xs uppercase">
                        <tr>
                            <th className="px-6 py-3">Vehicle ID</th>
                            <th className="px-6 py-3">Type</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3">Fuel / Ammo</th>
                            <th className="px-6 py-3">Location</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-military-700 font-mono">
                        {MOCK_VEHICLES.map((v) => (
                            <tr key={v.id} className="hover:bg-military-800/50 transition-colors">
                                <td className="px-6 py-4 font-bold text-white">{v.id}</td>
                                <td className="px-6 py-4 text-military-300">{v.name}</td>
                                <td className="px-6 py-4">
                                    <StatusBadge status={v.status} />
                                </td>
                                <td className="px-6 py-4 text-military-300">
                                    <div className="flex flex-col gap-1">
                                        <span className="flex items-center gap-2 text-xs">F: <ProgressBar value={v.fuel} color={v.fuel < 20 ? 'red' : 'green'} /></span>
                                        <span className="flex items-center gap-2 text-xs">A: <ProgressBar value={v.ammo} color="blue" /></span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-military-300 flex items-center gap-2">
                                    <Navigation size={12} className="text-radar-500" /> {v.location}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const StatusBadge = ({ status }: { status: Vehicle['status'] }) => {
    const styles = {
        ready: "bg-radar-900/30 text-radar-500 border-radar-500/50",
        maintenance: "bg-yellow-900/30 text-yellow-500 border-yellow-500/50",
        deployed: "bg-blue-900/30 text-blue-500 border-blue-500/50",
        critical: "bg-red-900/30 text-red-500 border-red-500/50",
    };

    const icons = {
        ready: CheckCircle,
        maintenance: Wrench,
        deployed: Navigation,
        critical: AlertTriangle,
    };

    const Icon = icons[status];

    return (
        <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs border font-medium uppercase tracking-wide", styles[status])}>
            <Icon size={12} />
            {status}
        </span>
    );
};

const ProgressBar = ({ value, color }: { value: number, color: string }) => (
    <div className="flex-1 h-1.5 w-20 bg-military-800 rounded-full overflow-hidden">
        <div
            className={cn("h-full rounded-full",
                color === 'green' ? "bg-radar-500" :
                    color === 'red' ? "bg-red-500" : "bg-cyan-500"
            )}
            style={{ width: `${value}%` }}
        />
    </div>
);
