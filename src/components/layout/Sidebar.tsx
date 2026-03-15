import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import {
    LayoutDashboard, Users, Search, FileText, MessageSquare, DollarSign,
    ChevronLeft, ChevronRight, LogOut, Moon, Sun, Settings,
    Map, Package, ShoppingBag, BarChart3, ShieldCheck, Globe, Briefcase, Building2
} from 'lucide-react';
import { useAuthStore } from '../../stores/authStore';
import { useThemeStore } from '../../stores/themeStore';
import type { Portal } from '../../types';

interface NavItem {
    label: string;
    icon: React.ReactNode;
    to: string;
    badge?: number;
}

const navItems: Record<Portal, NavItem[]> = {
    customer: [
        { label: 'My Trips', icon: <Map size={18} />, to: '/customer/trips' },
        { label: 'Discover', icon: <Search size={18} />, to: '/customer/discover' },
        { label: 'Itinerary Builder', icon: <FileText size={18} />, to: '/customer/itinerary' },
        { label: 'Wishlist', icon: <ShoppingBag size={18} />, to: '/customer/wishlist' },
        { label: 'Profile', icon: <Settings size={18} />, to: '/customer/profile' },
    ],
    agent: [
        { label: 'Dashboard', icon: <LayoutDashboard size={18} />, to: '/agent/dashboard' },
        { label: 'Clients', icon: <Users size={18} />, to: '/agent/clients' },
        { label: 'Booking Engine', icon: <Search size={18} />, to: '/agent/booking' },
        { label: 'Quotations', icon: <FileText size={18} />, to: '/agent/quotations' },
        { label: 'Itineraries', icon: <Map size={18} />, to: '/agent/itineraries' },
        { label: 'Messages', icon: <MessageSquare size={18} />, to: '/agent/messages', badge: 4 },
        { label: 'Commissions', icon: <DollarSign size={18} />, to: '/agent/commissions' },
    ],
    admin: [
        { label: 'Dashboard', icon: <LayoutDashboard size={18} />, to: '/admin/dashboard' },
        { label: 'Agents', icon: <Briefcase size={18} />, to: '/admin/agents' },
        { label: 'Financials', icon: <DollarSign size={18} />, to: '/admin/financials' },
        { label: 'Suppliers', icon: <Building2 size={18} />, to: '/admin/suppliers' },
        { label: 'Products', icon: <Package size={18} />, to: '/admin/products' },
        { label: 'Channels', icon: <Globe size={18} />, to: '/admin/channels' },
        { label: 'Compliance', icon: <ShieldCheck size={18} />, to: '/admin/compliance' },
        { label: 'Analytics', icon: <BarChart3 size={18} />, to: '/admin/analytics' },
    ],
};

const portalConfig: Record<Portal, { accent: string; bg: string; label: string; gradient: string }> = {
    customer: { accent: '#FF6B4A', bg: 'from-[#FF6B4A] to-[#FFB800]', label: 'Customer Portal', gradient: 'bg-gradient-to-br from-[#FF6B4A] to-[#FFB800]' },
    agent: { accent: '#1B9C85', bg: 'from-[#1B9C85] to-[#0A2647]', label: 'Agent Portal', gradient: 'bg-gradient-to-br from-[#1B9C85] to-[#0A2647]' },
    admin: { accent: '#0A2647', bg: 'from-[#0A2647] to-[#1B9C85]', label: 'Admin Portal', gradient: 'bg-gradient-to-br from-[#0A2647] to-[#1B9C85]' },
};

export default function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);
    const { user, portal, logout } = useAuthStore();
    const { isDark, toggle } = useThemeStore();
    const navigate = useNavigate();

    if (!portal || !user) return null;
    const config = portalConfig[portal];
    const items = navItems[portal];

    const handleLogout = () => { logout(); navigate('/'); };

    return (
        <motion.aside
            animate={{ width: collapsed ? 68 : 240 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="relative flex flex-col bg-white dark:bg-[#0D1B2E] border-r border-slate-100 dark:border-[#1A2D45] h-screen overflow-hidden flex-shrink-0"
        >
            {/* Logo & Portal */}
            <div className={clsx('flex items-center gap-3 px-4 py-5 border-b border-slate-100 dark:border-[#1A2D45]', collapsed && 'justify-center')}>
                <div className={clsx('w-9 h-9 rounded-xl flex-shrink-0 flex items-center justify-center text-white font-bold text-sm', config.gradient)}>
                    TO
                </div>
                <AnimatePresence>
                    {!collapsed && (
                        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
                            <div className="font-display font-bold text-[#0A2647] dark:text-white text-sm leading-tight">TravelOS</div>
                            <div className="text-xs text-slate-400">{config.label}</div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Nav Items */}
            <nav className="flex-1 py-4 flex flex-col gap-1 px-2 overflow-y-auto no-scrollbar">
                {items.map((item) => (
                    <NavLink key={item.to} to={item.to}>
                        {({ isActive }) => (
                            <motion.div
                                whileHover={{ x: 3 }}
                                className={clsx(
                                    'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 cursor-pointer',
                                    collapsed ? 'justify-center' : '',
                                    isActive
                                        ? 'text-white'
                                        : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-[#1A2D45] hover:text-slate-700 dark:hover:text-slate-200',
                                )}
                                style={isActive ? { background: `linear-gradient(135deg, ${config.accent}, ${config.accent}cc)`, boxShadow: `0 4px 15px ${config.accent}40` } : {}}
                                title={collapsed ? item.label : undefined}
                            >
                                <span className="flex-shrink-0">{item.icon}</span>
                                <AnimatePresence>
                                    {!collapsed && (
                                        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm font-medium flex-1">
                                            {item.label}
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                                {item.badge !== undefined && !collapsed && (
                                    <span className="bg-[#FF6B4A] text-white text-xs font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                                        {item.badge}
                                    </span>
                                )}
                            </motion.div>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* Bottom Actions */}
            <div className="border-t border-slate-100 dark:border-[#1A2D45] p-2 space-y-1">
                <button
                    onClick={toggle}
                    className={clsx('flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-[#1A2D45] transition-colors', collapsed && 'justify-center')}
                >
                    {isDark ? <Sun size={18} /> : <Moon size={18} />}
                    {!collapsed && <span className="text-sm font-medium">{isDark ? 'Light Mode' : 'Dark Mode'}</span>}
                </button>
                <button
                    onClick={handleLogout}
                    className={clsx('flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors', collapsed && 'justify-center')}
                >
                    <LogOut size={18} />
                    {!collapsed && <span className="text-sm font-medium">Logout</span>}
                </button>

                {!collapsed && (
                    <div className="flex items-center gap-3 px-3 py-2.5">
                        <img src={user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} className="w-8 h-8 rounded-full" alt={user.name} />
                        <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate">{user.name}</div>
                            <div className="text-xs text-slate-400 truncate">{user.role}</div>
                        </div>
                    </div>
                )}
            </div>

            {/* Collapse Toggle */}
            <button
                onClick={() => setCollapsed(!collapsed)}
                className="absolute top-1/2 -right-3.5 -translate-y-1/2 w-7 h-7 bg-white dark:bg-[#0D1B2E] border border-slate-200 dark:border-[#1A2D45] rounded-full flex items-center justify-center shadow-sm hover:bg-slate-50 dark:hover:bg-[#1A2D45] transition-colors z-10"
            >
                {collapsed ? <ChevronRight size={14} className="text-slate-500" /> : <ChevronLeft size={14} className="text-slate-500" />}
            </button>
        </motion.aside>
    );
}
