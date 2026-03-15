import { useState } from 'react';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Calendar, DollarSign, Users, FileText, TrendingUp, Clock, Bell, CheckCircle, AlertCircle } from 'lucide-react';
import { bookings, messageThreads, revenueData } from '../../data/mockData';
import { useAuthStore } from '../../stores/authStore';
import StatCard from '../../components/ui/StatCard';
import Card, { CardHeader, CardTitle } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import type { BookingStatus } from '../../types';

const agentKpis = [
    { label: 'Revenue (MTD)', value: 128000, prefix: '$', change: 14.2, icon: <DollarSign size={18} />, color: 'text-[#1B9C85] bg-[#1B9C85]/10' },
    { label: 'Bookings (MTD)', value: 24, change: 8.5, icon: <Calendar size={18} />, color: 'text-[#FF6B4A] bg-[#FF6B4A]/10' },
    { label: 'Active Clients', value: 42, change: 5.0, icon: <Users size={18} />, color: 'text-[#0A2647] bg-[#0A2647]/10' },
    { label: 'Conversion Rate', value: '68%', change: 2.1, icon: <TrendingUp size={18} />, color: 'text-[#FFB800] bg-[#FFB800]/10' },
];

const tasks = [
    { id: 1, type: 'urgent', text: 'Follow up with Ahmed Al-Rashid – upgrade request pending', time: '2h ago' },
    { id: 2, type: 'reminder', text: 'Send payment reminder to Emma Thompson (TRV-2025-002)', time: '4h ago' },
    { id: 3, type: 'info', text: 'Priya Sharma – visa documents requested', time: '1 day ago' },
    { id: 4, type: 'done', text: 'Marcus Chen quotation sent & viewed', time: '2 days ago' },
];

export default function AgentDashboard() {
    const { user } = useAuthStore();
    const [greeting] = useState(() => {
        const h = new Date().getHours();
        if (h < 12) return 'Good morning';
        if (h < 18) return 'Good afternoon';
        return 'Good evening';
    });

    const upcomingBookings = bookings.filter(b => b.status === 'confirmed' || b.status === 'pending').slice(0, 4);

    return (
        <div className="p-6 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-display font-bold text-2xl text-slate-800 dark:text-slate-100">
                        {greeting}, {user?.name?.split(' ')[0]} 👋
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">Here's what's happening today — {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="relative p-2.5 bg-white dark:bg-[#0D1B2E] rounded-xl border border-slate-100 dark:border-[#1A2D45] hover:bg-slate-50 transition-colors">
                        <Bell size={18} className="text-slate-500" />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#FF6B4A] rounded-full" />
                    </button>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {agentKpis.map((kpi, i) => (
                    <StatCard key={kpi.label} {...kpi} delay={i * 0.1}
                        iconColor={kpi.color} icon={kpi.icon} />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                {/* Revenue Chart */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Revenue Performance</CardTitle>
                        <span className="text-xs text-slate-400">vs Target</span>
                    </CardHeader>
                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={revenueData.slice(-6)} barGap={4}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" vertical={false} />
                            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
                            <Tooltip formatter={(v: any) => [`$${v.toLocaleString()}`, '']} contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }} />
                            <Bar dataKey="target" fill="rgba(27,156,133,0.15)" radius={[4, 4, 0, 0]} name="Target" />
                            <Bar dataKey="revenue" fill="#1B9C85" radius={[4, 4, 0, 0]} name="Revenue" />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>

                {/* Task List */}
                <Card>
                    <CardHeader>
                        <CardTitle>Today's Tasks</CardTitle>
                        <span className="text-xs font-medium text-[#FF6B4A]">{tasks.filter(t => t.type !== 'done').length} pending</span>
                    </CardHeader>
                    <div className="space-y-3">
                        {tasks.map(task => (
                            <div key={task.id} className="flex items-start gap-3 text-sm">
                                {task.type === 'urgent' && <AlertCircle size={16} className="text-[#FF6B4A] flex-shrink-0 mt-0.5" />}
                                {task.type === 'reminder' && <Clock size={16} className="text-[#FFB800] flex-shrink-0 mt-0.5" />}
                                {task.type === 'info' && <Bell size={16} className="text-blue-500 flex-shrink-0 mt-0.5" />}
                                {task.type === 'done' && <CheckCircle size={16} className="text-[#1B9C85] flex-shrink-0 mt-0.5" />}
                                <div>
                                    <p className={`text-slate-700 dark:text-slate-300 ${task.type === 'done' ? 'line-through opacity-50' : ''}`}>{task.text}</p>
                                    <p className="text-xs text-slate-400 mt-0.5">{task.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Bookings */}
                <Card>
                    <CardHeader>
                        <CardTitle>Recent Bookings</CardTitle>
                        <button className="text-xs text-[#1B9C85] font-medium hover:underline">View all</button>
                    </CardHeader>
                    <div className="space-y-3">
                        {upcomingBookings.map(b => (
                            <div key={b.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-[#1A2D45] transition-colors">
                                <div className="w-9 h-9 bg-[#1B9C85]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <FileText size={16} className="text-[#1B9C85]" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-slate-800 dark:text-slate-100 truncate">{b.customerName}</p>
                                    <p className="text-xs text-slate-500 truncate">{b.destination} · {new Date(b.departureDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                                </div>
                                <div className="text-right flex-shrink-0">
                                    <Badge variant={b.status as BookingStatus}>{b.status}</Badge>
                                    <p className="text-xs text-slate-500 mt-1">${b.totalAmount.toLocaleString()}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Recent Messages */}
                <Card>
                    <CardHeader>
                        <CardTitle>Recent Messages</CardTitle>
                        <span className="text-xs font-medium text-[#FF6B4A]">{messageThreads.reduce((s, m) => s + m.unreadCount, 0)} unread</span>
                    </CardHeader>
                    <div className="space-y-3">
                        {messageThreads.slice(0, 4).map(thread => (
                            <div key={thread.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-[#1A2D45] transition-colors cursor-pointer">
                                <div className="relative">
                                    <img src={thread.customerAvatar} className="w-9 h-9 rounded-full" alt={thread.customerName} />
                                    {thread.unreadCount > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF6B4A] text-white text-xs rounded-full flex items-center justify-center font-bold">{thread.unreadCount}</span>}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between mb-0.5">
                                        <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{thread.customerName}</p>
                                        <span className="text-xs text-slate-400">{new Date(thread.lastMessageAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                                    </div>
                                    <p className="text-xs text-slate-500 truncate">{thread.lastMessage}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
}
