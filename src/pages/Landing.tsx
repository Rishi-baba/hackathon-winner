import { Hero } from '../components/landing/Hero';
import { Shield, Database, Zap, FileJson } from 'lucide-react';

export const Landing = () => {
    return (
        <div className="flex flex-col">
            <Hero />

            <div className="border-t border-military-800 bg-military-900/30 backdrop-blur-sm z-20">
                <div className="max-w-7xl mx-auto px-12 py-20">
                    <div className="flex items-end justify-between mb-12">
                        <div>
                            <h2 className="text-3xl font-display font-bold text-white mb-2">PLATFORM CAPABILITIES</h2>
                            <p className="text-military-300 max-w-md">
                                Engineered for rapid deployment in high-security environments.
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <FeatureCard
                            icon={Zap}
                            title="Rapid App Generation"
                            desc="Drag-and-drop studio to build vehicle manifests, convoy trackers, and maintenance logs in minutes."
                        />
                        <FeatureCard
                            icon={Shield}
                            title="Secure RBAC"
                            desc="Granular permission controls for COs, Mechanics, and Logistics Officers by default."
                        />
                        <FeatureCard
                            icon={FileJson}
                            title="Audit Compliance"
                            desc="Immutable logging of every action. Tamper-evident architecture for post-mission review."
                        />
                        <FeatureCard
                            icon={Database}
                            title="Offline First"
                            desc="Deploys to edge devices with full sync capabilities when connectivity is restored."
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

const FeatureCard = ({ icon: Icon, title, desc }: any) => (
    <div className="p-6 rounded-lg border border-military-700 bg-military-800/50 hover:border-radar-500/50 hover:bg-military-800 transition-all duration-300 group">
        <div className="w-12 h-12 rounded bg-military-900 border border-military-600 flex items-center justify-center text-radar-500 mb-4 group-hover:scale-110 transition-transform group-hover:shadow-glow">
            <Icon size={24} />
        </div>
        <h3 className="text-lg font-display font-bold text-white mb-2 group-hover:text-radar-400 transition-colors">{title}</h3>
        <p className="text-sm text-military-300 leading-relaxed">{desc}</p>
    </div>
);
