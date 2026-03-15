import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plane, Users, ShieldCheck, ArrowRight, Globe, Star, Zap } from 'lucide-react';

const portals = [
    {
        id: 'customer',
        label: 'Traveler Portal',
        subtitle: 'Discover & book dream trips',
        icon: <Plane size={32} />,
        gradient: 'from-[#FF6B4A] via-[#FF8B6E] to-[#FFB800]',
        glow: 'shadow-[#FF6B4A]/30',
        href: '/customer/discover',
        loginHref: '/login/customer',
        features: ['AI Itinerary Builder', 'Real-time Tracking', 'Loyalty Rewards'],
    },
    {
        id: 'agent',
        label: 'Agent Portal',
        subtitle: 'Manage clients & close deals',
        icon: <Users size={32} />,
        gradient: 'from-[#1B9C85] via-[#22C5A8] to-[#0A2647]',
        glow: 'shadow-[#1B9C85]/30',
        href: '/agent/dashboard',
        loginHref: '/login/agent',
        features: ['360° Client Profiles', 'Smart Quotations', 'Commission Tracker'],
    },
    {
        id: 'admin',
        label: 'Admin Portal',
        subtitle: 'Control your entire business',
        icon: <ShieldCheck size={32} />,
        gradient: 'from-[#0A2647] via-[#0D3562] to-[#1B9C85]',
        glow: 'shadow-[#0A2647]/30',
        href: '/admin/dashboard',
        loginHref: '/login/admin',
        features: ['Executive Analytics', 'Supplier Management', 'Financial Control'],
    },
];

const stats = [
    { value: '10K+', label: 'Happy Travelers' },
    { value: '500+', label: 'Active Agents' },
    { value: '200+', label: 'Destinations' },
    { value: '99.9%', label: 'Uptime SLA' },
];

export default function PortalSelection() {
    const navigate = useNavigate();
    const [hovered, setHovered] = useState<string | null>(null);

    return (
        <div className="min-h-screen animated-gradient flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-6">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur">
                        <Globe size={22} className="text-white" />
                    </div>
                    <div>
                        <span className="font-display font-bold text-white text-xl tracking-tight">TravelOS</span>
                        <div className="text-white/50 text-xs">Travel Management Platform</div>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Zap size={16} className="text-[#FFB800]" />
                    <span className="text-white/80 text-sm font-medium">v3.0 Platform</span>
                </div>
            </div>

            {/* Hero */}
            <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16 max-w-2xl"
                >
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-white/80 text-sm font-medium mb-6">
                        <Star size={14} className="text-[#FFB800]" fill="#FFB800" />
                        Next-Generation Travel Operating System
                    </div>
                    <h1 className="font-display font-black text-4xl md:text-6xl text-white leading-tight mb-4">
                        Your Gateway to<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB800] to-[#FF6B4A]">Seamless Travel</span>
                    </h1>
                    <p className="text-white/60 text-lg">
                        One platform. Three powerful portals. Designed for travelers, agents, and agencies alike.
                    </p>
                </motion.div>

                {/* Portal Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mb-16">
                    {portals.map((portal, i) => (
                        <motion.div
                            key={portal.id}
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 + i * 0.12, type: 'spring', stiffness: 300, damping: 25 }}
                            onHoverStart={() => setHovered(portal.id)}
                            onHoverEnd={() => setHovered(null)}
                            className="relative cursor-pointer group"
                            onClick={() => navigate(portal.loginHref)}
                        >
                            <div className={`relative rounded-3xl overflow-hidden border border-white/15 bg-white/8 backdrop-blur-xl p-7 transition-all duration-300 ${hovered === portal.id ? 'shadow-2xl ' + portal.glow + ' -translate-y-2' : ''}`}
                                style={{ transform: hovered === portal.id ? 'translateY(-8px)' : 'translateY(0)', transition: 'transform 0.3s ease' }}>
                                {/* Gradient icon bg */}
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${portal.gradient} flex items-center justify-center text-white mb-5 shadow-lg`}>
                                    {portal.icon}
                                </div>

                                <h3 className="font-display font-bold text-white text-xl mb-1">{portal.label}</h3>
                                <p className="text-white/60 text-sm mb-5">{portal.subtitle}</p>

                                <ul className="space-y-2.5 mb-6">
                                    {portal.features.map((f) => (
                                        <li key={f} className="flex items-center gap-2.5 text-sm text-white/70">
                                            <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${portal.gradient}`} />
                                            {f}
                                        </li>
                                    ))}
                                </ul>

                                <motion.div
                                    className={`flex items-center gap-2 font-semibold text-sm bg-gradient-to-r ${portal.gradient} bg-clip-text text-transparent`}
                                    animate={{ x: hovered === portal.id ? 4 : 0 }}
                                >
                                    Enter Portal <ArrowRight size={16} className="text-current" style={{ color: '#FF6B4A' }} />
                                </motion.div>

                                {/* Hover glow overlay */}
                                {hovered === portal.id && (
                                    <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${portal.gradient} opacity-5 pointer-events-none`} />
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="flex gap-8 md:gap-16 flex-wrap justify-center"
                >
                    {stats.map((s) => (
                        <div key={s.label} className="text-center">
                            <div className="font-display font-black text-3xl text-white">{s.value}</div>
                            <div className="text-white/50 text-sm">{s.label}</div>
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* Demo credentials hint */}
            <div className="text-center pb-8">
                <p className="text-white/40 text-xs">
                    Demo: customer@demo.com · agent@demo.com · admin@demo.com &nbsp;|&nbsp; Password: demo123
                </p>
            </div>
        </div>
    );
}
