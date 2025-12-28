import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, LayoutGrid, Terminal, Activity } from 'lucide-react';
import { cn } from '../../lib/utils';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {



    return (
        <div className="min-h-screen bg-military-950 flex flex-col text-military-100 font-sans selection:bg-radar-500 selection:text-military-900">
            <Navbar />
            <main className="flex-1 flex flex-col relative overflow-hidden">
                {/* Background Grid Pattern */}
                <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(45,255,122,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(45,255,122,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />

                <div className="relative z-10 flex-1 flex flex-col">
                    {children}
                </div>
            </main>
        </div>
    );
};

const Navbar = () => {
    const location = useLocation();

    return (
        <nav className="h-16 border-b border-military-700 bg-military-900/80 backdrop-blur-md sticky top-0 z-50 flex items-center px-6 justify-between">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-radar-900 border border-radar-600 flex items-center justify-center text-radar-500 shadow-glow">
                    <Shield size={18} />
                </div>
                <div className="flex flex-col leading-none">
                    <span className="font-display font-bold text-lg tracking-wider text-white">DEFENCE OS</span>
                    <span className="text-[10px] text-radar-500 tracking-[0.2em] uppercase">Logistics Command</span>
                </div>
            </div>

            <div className="flex items-center gap-1">
                <NavLink to="/" icon={Terminal} active={location.pathname === '/'}>Overview</NavLink>
                <NavLink to="/studio" icon={LayoutGrid} active={location.pathname === '/studio'}>Studio</NavLink>
                <NavLink to="/audit" icon={Activity} active={location.pathname === '/audit'}>Audit</NavLink>
            </div>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-xs text-military-300">
                    <span className="w-2 h-2 rounded-full bg-radar-500 animate-pulse shadow-glow" />
                    SYSTEM ONLINE
                </div>
                <div className="h-4 w-px bg-military-700" />
                <div className="text-xs font-mono text-radar-500 border border-radar-900 bg-radar-900/20 px-2 py-1 rounded">
                    SECURE_MODE: ACTIVE
                </div>
            </div>
        </nav>
    );
};

const NavLink = ({ to, icon: Icon, children, active }: any) => (
    <Link
        to={to}
        className={cn(
            "flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all duration-200 border-b-2",
            active
                ? "text-radar-400 border-radar-500 bg-radar-900/10 shadow-[0_4px_12px_-4px_rgba(45,255,122,0.2)]"
                : "text-military-300 border-transparent hover:text-white hover:bg-military-800"
        )}
    >
        <Icon size={16} />
        {children}
    </Link>
);
