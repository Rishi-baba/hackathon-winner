import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Loader2, Server, Shield, FileCode, Radio } from 'lucide-react';
import { cn } from '../lib/utils';

const STEPS = [
    { id: 1, label: 'Initializing secure schema', icon: FileCode, duration: 1500 },
    { id: 2, label: 'Applying role-based access control (RBAC)', icon: Shield, duration: 1200 },
    { id: 3, label: 'Enabling immutable audit ledger', icon: Server, duration: 1000 },
    { id: 4, label: 'Deploying vehicle readiness module', icon: Radio, duration: 2000 },
];

export const GenerationInterface = () => {
    const navigate = useNavigate();
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [logs, setLogs] = useState<string[]>([]);

    useEffect(() => {
        let timeout: ReturnType<typeof setTimeout>;

        const processStep = (index: number) => {
            if (index >= STEPS.length) {
                setTimeout(() => navigate('/app/convoy'), 800);
                return;
            }

            setLogs(prev => [...prev, `[SYSTEM] Processing ${STEPS[index].label}...`]);

            timeout = setTimeout(() => {
                setLogs(prev => [...prev, `[OK] ${STEPS[index].label} completed.`]);
                setCurrentStepIndex(index + 1);
                processStep(index + 1);
            }, STEPS[index].duration);
        };

        processStep(0);

        return () => clearTimeout(timeout);
    }, [navigate]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] bg-military-950 relative overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 pointer-events-none opacity-10 bg-[linear-gradient(#2DFF7A_1px,transparent_1px),linear-gradient(90deg,#2DFF7A_1px,transparent_1px)] bg-[size:30px_30px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_70%)]" />

            <div className="w-full max-w-2xl p-8 relative z-10">
                <div className="mb-12 text-center">
                    <h1 className="text-3xl font-display font-bold text-white mb-2 tracking-widest">
                        DEPLOYING APPLICATION
                    </h1>
                    <p className="text-military-400 font-mono text-sm">
                        Session ID: <span className="text-radar-500">CNV-992-ALPHA</span>
                    </p>
                </div>

                <div className="space-y-6 bg-military-900/50 backdrop-blur-sm p-8 rounded-lg border border-military-700 shadow-2xl">
                    {STEPS.map((step, index) => {
                        const isCompleted = index < currentStepIndex;
                        const isCurrent = index === currentStepIndex;

                        return (
                            <div key={step.id} className="flex items-center gap-4">
                                <div className={cn(
                                    "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500",
                                    isCompleted ? "bg-radar-500/20 border-radar-500 text-radar-500" :
                                        isCurrent ? "bg-radar-500/10 border-radar-500/50 text-radar-400 shadow-glow" :
                                            "bg-military-800 border-military-700 text-military-600"
                                )}>
                                    {isCompleted ? <Check size={20} /> :
                                        isCurrent ? <Loader2 size={20} className="animate-spin" /> :
                                            <step.icon size={18} />}
                                </div>

                                <div className="flex-1">
                                    <h3 className={cn(
                                        "font-display font-bold text-lg transition-colors duration-300",
                                        isCompleted ? "text-white" :
                                            isCurrent ? "text-radar-400" :
                                                "text-military-600"
                                    )}>
                                        {step.label}
                                    </h3>
                                    {isCurrent && (
                                        <div className="h-1 w-full bg-military-800 mt-2 rounded-full overflow-hidden">
                                            <div className="h-full bg-radar-500 animate-[loading_1.5s_ease-in-out_infinite]" style={{ width: '60%' }} />
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Terminal Log Output */}
                <div className="mt-8 p-4 bg-black rounded border border-military-800 font-mono text-xs h-32 overflow-hidden opacity-70">
                    {logs.map((log, i) => (
                        <div key={i} className="text-radar-500/80 mb-1">{`> ${log}`}</div>
                    ))}
                    <div className="animate-pulse text-radar-500">_</div>
                </div>
            </div>
        </div>
    );
};
