import { ArrowRight, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';

export const Hero = () => {
    return (
        <div className="relative flex flex-col items-start justify-center min-h-[80vh] px-12 z-10 overflow-hidden">

            {/* Abstract Background Elements */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-radar-500/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="space-y-6 max-w-4xl relative z-20">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-military-800/50 border border-military-700 text-radar-500 text-xs font-mono tracking-widest uppercase mb-4">
                    <span className="w-2 h-2 rounded-full bg-radar-500 animate-pulse" />
                    System Operational v2.4.0
                </div>

                <h1 className="text-6xl md:text-7xl font-display font-bold leading-[0.9] tracking-tighter text-white">
                    INTEGRATED <span className="text-transparent bg-clip-text bg-gradient-to-r from-radar-500 to-cyan-500">LOGISTICS</span><br />
                    PLATFORM FOR DEFENCE
                </h1>

                <p className="text-xl text-military-300 max-w-xl leading-relaxed">
                    Build mission-ready operational workflows in minutes.
                    Audit-logged, role-secured, and deployable to edge units instantly.
                </p>

                <div className="flex items-center gap-4 pt-4">
                    <Link to="/studio">
                        <Button size="lg" icon={Terminal} className="shadow-glow-lg">
                            Open App Studio
                        </Button>
                    </Link>
                    <Button variant="secondary" size="lg" icon={ArrowRight}>
                        View Capabilities
                    </Button>
                </div>
            </div>

            {/* Decorative Grid on Right */}
            <div className="absolute top-1/2 right-10 -translate-y-1/2 hidden lg:block opacity-30">
                <svg width="400" height="400" viewBox="0 0 400 400" className="w-[500px] h-[500px]">
                    <path d="M0 200 H400 M200 0 V400" stroke="#2DFF7A" strokeWidth="1" />
                    <circle cx="200" cy="200" r="100" stroke="#2DFF7A" strokeWidth="1" fill="none" />
                    <circle cx="200" cy="200" r="150" stroke="#2DFF7A" strokeWidth="0.5" strokeDasharray="4 4" fill="none" />
                    <path d="M200 100 L200 300 M100 200 L300 200" stroke="#2DFF7A" strokeWidth="0.5" />
                </svg>
            </div>
        </div>
    );
};
