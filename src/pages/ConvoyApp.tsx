import { VehicleTable } from '../components/generated/VehicleTable';
import { Activity, Shield, Users, Wrench } from 'lucide-react';
import { cn } from '../lib/utils';

export const ConvoyApp = () => {
    return (
        <div className="bg-military-950 min-h-full p-8 flex flex-col gap-8">

            {/* App Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-display font-bold text-white tracking-widest flex items-center gap-3">
                        <span className="w-2 h-8 bg-radar-500 shadow-glow rounded-sm" />
                        CONVOY READINESS DASHBOARD
                    </h1>
                    <p className="text-military-400 mt-1 ml-5">Unit 4th Infantry - Logistics Command</p>
                </div>
                <div className="flex gap-4">
                    <div className="text-right">
                        <div className="text-xs text-military-500 uppercase">Current DEFCON</div>
                        <div className="text-xl font-bold text-white font-display bg-red-900/20 border border-red-900 px-3 rounded text-center text-red-500">5</div>
                    </div>
                </div>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard title="Readiness" value="87%" sub="Mission Capable" icon={Activity} color="green" />
                <StatCard title="Active Personnel" value="142" sub="On Duty" icon={Users} color="blue" />
                <StatCard title="Security Level" value="HIGH" sub="Encryption Active" icon={Shield} color="green" />
                <StatCard title="Start Ups Pending" value="3" sub="Requires Maintenance" icon={Wrench} color="yellow" />
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <VehicleTable />
                </div>

                {/* Right Sidebar Widget */}
                <div className="space-y-6">
                    <div className="border border-military-700 bg-military-900/50 rounded-lg p-6">
                        <h3 className="font-display font-bold text-white mb-4 border-b border-military-800 pb-2">ALERTS</h3>
                        <div className="space-y-4">
                            <AlertItem level="critical" msg="Variant C Fuel Pump Failure - V-DELTA-09" time="10m ago" />
                            <AlertItem level="warning" msg="Supply Route Beta congestion reported" time="32m ago" />
                            <AlertItem level="info" msg="Weather update: Sandstorm approaching Sector 4" time="1h ago" />
                        </div>
                    </div>

                    <div className="border border-military-700 bg-military-900/50 rounded-lg p-6 relative overflow-hidden">
                        <h3 className="font-display font-bold text-white mb-2 relative z-10">MAP OVERVIEW</h3>
                        <div className="h-48 rounded bg-military-950 border border-military-800 relative opacity-70 group cursor-pointer hover:opacity-100 transition-opacity">
                            {/* Fake Map Grid */}
                            <div className="absolute inset-0 bg-[linear-gradient(transparent_19px,#1F2923_20px),linear-gradient(90deg,transparent_19px,#1F2923_20px)] bg-[size:20px_20px]" />
                            <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-blue-500 rounded-full shadow-glow animate-pulse" />
                            <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-radar-500 rounded-full" />
                            <div className="absolute bottom-1/4 right-1/4 w-2 h-2 bg-radar-500 rounded-full" />
                            <div className="absolute font-mono text-[10px] text-radar-500 bottom-2 right-2">LIVE FEED // OFFLINE</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ title, value, sub, icon: Icon, color }: any) => (
    <div className="bg-military-900/50 border border-military-700 p-6 rounded-lg relative overflow-hidden hover:border-military-500 transition-colors group">
        <div className={cn("absolute right-0 top-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity",
            color === 'green' ? "text-radar-500" : color === 'blue' ? "text-cyan-500" : "text-yellow-500"
        )}>
            <Icon size={64} />
        </div>

        <div className="relative z-10">
            <div className="text-military-400 text-xs font-bold uppercase tracking-wider mb-1 flex items-center gap-2">
                {title}
            </div>
            <div className={cn("text-4xl font-display font-bold",
                color === 'green' ? "text-white" : color === 'blue' ? "text-cyan-100" : "text-yellow-100"
            )}>
                {value}
            </div>
            <div className={cn("text-xs font-mono mt-1",
                color === 'green' ? "text-radar-500" : color === 'blue' ? "text-cyan-500" : "text-yellow-500"
            )}>
                {sub}
            </div>
        </div>
    </div>
);

const AlertItem = ({ level, msg, time }: any) => (
    <div className="flex gap-3 items-start">
        <div className={cn("mt-1.5 w-2 h-2 rounded-full shrink-0",
            level === 'critical' ? "bg-red-500 shadow-glow animate-pulse" :
                level === 'warning' ? "bg-yellow-500" : "bg-blue-500"
        )} />
        <div>
            <p className="text-sm text-gray-300 leading-tight">{msg}</p>
            <p className="text-[10px] text-military-500 font-mono mt-0.5">{time}</p>
        </div>
    </div>
);
