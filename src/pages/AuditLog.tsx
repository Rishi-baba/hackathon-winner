import { Shield, Lock, Search, Filter } from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from '../components/ui/Button';

const AUDIT_LOGS = [
    { id: 'LOG-9921', time: '2023-11-15T14:02:11Z', actor: 'SYSTEM_CORE', action: 'SYNC_VEHICLE_DB', hash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', status: 'VERIFIED' },
    { id: 'LOG-9920', time: '2023-11-15T14:00:05Z', actor: 'Officer Reynolds', action: 'AUTH_LOGIN_SUCCESS', hash: '7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069', status: 'VERIFIED' },
    { id: 'LOG-9919', time: '2023-11-15T13:58:22Z', actor: 'Automated_Agent_04', action: 'READINESS_CHECK_FAIL', hash: '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', status: 'FLAGGED' },
    { id: 'LOG-9918', time: '2023-11-15T13:45:00Z', actor: 'Admin_Console', action: 'CONFIG_UPDATE_RBAC', hash: '6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b', status: 'VERIFIED' },
    { id: 'LOG-9917', time: '2023-11-15T13:30:11Z', actor: 'SYSTEM_CORE', action: 'DEPLOY_CONTRACT_INIT', hash: 'd4735e3a265e16eee03f59718b9b5d03019c07d8b6c51f90da3a666eec13ab35', status: 'VERIFIED' },
    { id: 'LOG-9916', time: '2023-11-15T13:28:45Z', actor: 'Officer Reynolds', action: 'CREATE_WORKFLOW', hash: '4e07408562bedb8b60ce05d1decfe3ad16b72230967de01f640b7e4729b49fce', status: 'VERIFIED' },
    { id: 'LOG-9915', time: '2023-11-15T13:15:00Z', actor: 'SYSTEM_CORE', action: 'BOOT_SEQUENCE_OK', hash: 'ef797c8118f02dfb649607dd5d3f8c7623048c9c063d532cc95c5ed7a898a64f', status: 'VERIFIED' },
];

export const AuditLog = () => {
    return (
        <div className="flex flex-col min-h-[calc(100vh-64px)] bg-military-950">

            {/* Security Banner */}
            <div className="bg-military-900 border-b border-military-700 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3 text-military-300">
                    <div className="bg-military-800 p-2 rounded-full text-radar-500 border border-radar-500/30 shadow-glow">
                        <Shield size={18} />
                    </div>
                    <div>
                        <h2 className="text-sm font-bold text-white tracking-wider">IMMUTABLE LEDGER: ACTIVE</h2>
                        <p className="text-xs font-mono text-military-500">Hash Chain Verification: ENFORCED</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" icon={Filter}>Filter</Button>
                    <Button variant="ghost" size="sm" icon={Search}>Search</Button>
                    <Button variant="secondary" size="sm" icon={Lock}>Export Encrypted Log</Button>
                </div>
            </div>

            {/* Log Table */}
            <div className="flex-1 p-6 relative">
                <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_bottom,#0B0F0D_0%,transparent_10%)] z-10" />

                <div className="border border-military-800 rounded bg-military-900/30 overflow-hidden backdrop-blur-sm">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-military-900 text-military-400 font-mono text-xs uppercase tracking-wider">
                            <tr>
                                <th className="p-4 border-b border-military-800 font-medium">Log ID</th>
                                <th className="p-4 border-b border-military-800 font-medium">Timestamp (UTC)</th>
                                <th className="p-4 border-b border-military-800 font-medium">Actor</th>
                                <th className="p-4 border-b border-military-800 font-medium">Action Event</th>
                                <th className="p-4 border-b border-military-800 font-medium">Cryptographic Hash</th>
                                <th className="p-4 border-b border-military-800 font-medium">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-military-800/50 font-mono text-xs text-military-300">
                            {AUDIT_LOGS.map((log) => (
                                <tr key={log.id} className="hover:bg-military-800/40 transition-colors group">
                                    <td className="p-4 font-bold text-white group-hover:text-radar-400">{log.id}</td>
                                    <td className="p-4">{log.time}</td>
                                    <td className="p-4 text-white">{log.actor}</td>
                                    <td className="p-4">
                                        <span className="bg-military-950 border border-military-700 px-1.5 py-0.5 rounded text-[10px] text-radar-300">
                                            {log.action}
                                        </span>
                                    </td>
                                    <td className="p-4 font-mono text-[10px] text-military-500 group-hover:text-white transition-colors truncate max-w-[200px]">
                                        {log.hash}
                                    </td>
                                    <td className="p-4">
                                        <span className={cn(
                                            "px-2 py-0.5 rounded text-[10px] font-bold border",
                                            log.status === 'VERIFIED'
                                                ? "bg-radar-900/20 text-radar-500 border-radar-500/20"
                                                : "bg-red-900/20 text-red-500 border-red-500/20 animate-pulse"
                                        )}>
                                            {log.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-6 text-center">
                    <p className="text-xs text-military-600 font-mono uppercase tracking-widest">
                        End of Readable Stream // Logs are Archives to Cold Storage
                    </p>
                </div>
            </div>
        </div>
    );
};
