import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { DollarSign, Users, TrendingUp, Package, ArrowUpRight, AlertCircle } from 'lucide-react';
import { revenueData, agents } from '../../data/mockData';
import StatCard from '../../components/ui/StatCard';
import Card, { CardHeader, CardTitle } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';


const funnelData = [
    { name: 'Inquiries', value: 1240, fill: '#0A2647' },
    { name: 'Qualified', value: 820, fill: '#0D3562' },
    { name: 'Quotation Sent', value: 510, fill: '#1B9C85' },
    { name: 'Booked', value: 312, fill: '#22C5A8' },
];

const pieData = [
    { name: 'B2C', value: 45, color: '#FF6B4A' },
    { name: 'B2B Agent', value: 38, color: '#1B9C85' },
    { name: 'Corporate', value: 17, color: '#0A2647' },
];

export default function AdminDashboard() {
    const totalRevenue = revenueData.reduce((s, d) => s + d.revenue, 0);
    const totalBookings = revenueData.reduce((s, d) => s + d.bookings, 0);

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-display font-bold text-3xl text-slate-800 dark:text-slate-100">Executive Dashboard</h1>
                    <p className="text-slate-500 text-sm mt-1">Real-time business overview — Last updated just now</p>
                </div>
                <div className="flex gap-2">
                    <select className="text-sm border border-slate-200 dark:border-[#1A2D45] rounded-xl px-3 py-2 bg-white dark:bg-[#0D1B2E] text-slate-600 dark:text-slate-400">
                        <option>Year to Date</option>
                        <option>Last 90 Days</option>
                        <option>Last 30 Days</option>
                    </select>
                </div>
            </div>

            {/* KPI Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <StatCard label="Total Revenue (YTD)" value={totalRevenue} prefix="$" change={22.4} icon={<DollarSign size={18} />} iconColor="text-[#1B9C85] bg-[#1B9C85]/10" />
                <StatCard label="Total Bookings" value={totalBookings} change={15.2} icon={<Package size={18} />} iconColor="text-[#FF6B4A] bg-[#FF6B4A]/10" delay={0.1} />
                <StatCard label="Active Agents" value={agents.filter(a => a.status === 'active').length} change={5.0} icon={<Users size={18} />} iconColor="text-[#0A2647] bg-[#0A2647]/15" delay={0.2} />
                <StatCard label="Avg Commission Rate" value="11.8%" change={0.8} icon={<TrendingUp size={18} />} iconColor="text-[#FFB800] bg-[#FFB800]/10" delay={0.3} />
            </div>

            {/* Revenue Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Revenue vs Target (12 Months)</CardTitle>
                        <div className="flex items-center gap-3 text-xs text-slate-500">
                            <span className="flex items-center gap-1"><span className="w-3 h-1 bg-[#1B9C85] rounded-full inline-block" /> Revenue</span>
                            <span className="flex items-center gap-1"><span className="w-3 h-1 bg-[#0A2647]/30 rounded-full inline-block" /> Target</span>
                        </div>
                    </CardHeader>
                    <ResponsiveContainer width="100%" height={240}>
                        <AreaChart data={revenueData}>
                            <defs>
                                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#1B9C85" stopOpacity={0.3} />
                                    <stop offset="100%" stopColor="#1B9C85" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="tgt" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#0A2647" stopOpacity={0.2} />
                                    <stop offset="100%" stopColor="#0A2647" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" vertical={false} />
                            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
                            <Tooltip formatter={(v: any) => [`$${v.toLocaleString()}`, '']} contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }} />
                            <Area type="monotone" dataKey="target" fill="url(#tgt)" stroke="#0A2647" strokeWidth={1.5} strokeDasharray="4 4" name="Target" />
                            <Area type="monotone" dataKey="revenue" fill="url(#rev)" stroke="#1B9C85" strokeWidth={2.5} name="Revenue" />
                        </AreaChart>
                    </ResponsiveContainer>
                </Card>

                {/* Channel Mix */}
                <Card>
                    <CardHeader><CardTitle>Revenue by Channel</CardTitle></CardHeader>
                    <div className="flex justify-center my-2">
                        <PieChart width={160} height={160}>
                            <Pie data={pieData} cx={75} cy={75} innerRadius={48} outerRadius={70} dataKey="value" stroke="none">
                                {pieData.map((e, i) => <Cell key={i} fill={e.color} />)}
                            </Pie>
                        </PieChart>
                    </div>
                    <div className="space-y-3">
                        {pieData.map(item => (
                            <div key={item.name} className="flex items-center justify-between">
                                <div className="flex items-center gap-2 text-sm">
                                    <div className="w-3 h-3 rounded-full" style={{ background: item.color }} />
                                    <span className="text-slate-600 dark:text-slate-400">{item.name}</span>
                                </div>
                                <span className="font-bold text-slate-800 dark:text-slate-100">{item.value}%</span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* Agent Heatmap Table + Funnel */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Top Agents */}
                <Card>
                    <CardHeader>
                        <CardTitle>Agent Performance</CardTitle>
                        <button className="text-xs text-[#1B9C85] font-medium hover:underline">View all →</button>
                    </CardHeader>
                    <table className="w-full">
                        <thead>
                            <tr className="text-left border-b border-slate-100 dark:border-[#1A2D45]">
                                {['Agent', 'Revenue', 'Bookings', 'Conv.', 'Status'].map(h => (
                                    <th key={h} className="pb-2.5 text-xs font-semibold text-slate-400 uppercase">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {agents.map((agent) => {
                                const pct = Math.round((agent.totalRevenue / agent.targetRevenue) * 100);
                                return (
                                    <tr key={agent.id} className="border-b border-slate-50 dark:border-[#1A2D45]/50 hover:bg-slate-50 dark:hover:bg-[#1A2D45]/30 transition-colors last:border-0">
                                        <td className="py-3">
                                            <div className="flex items-center gap-2">
                                                <img src={agent.avatar} className="w-7 h-7 rounded-full" alt={agent.name} />
                                                <div>
                                                    <div className="text-sm font-medium text-slate-800 dark:text-slate-100">{agent.name}</div>
                                                    <div className="text-xs text-slate-400">{agent.team}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-3">
                                            <div className="text-sm font-bold text-slate-800 dark:text-slate-100">${(agent.totalRevenue / 1000).toFixed(0)}k</div>
                                            <div className="flex items-center gap-1 mt-1">
                                                <div className="h-1 rounded-full bg-slate-100 dark:bg-[#1A2D45] flex-1 max-w-[60px]">
                                                    <div className="h-full rounded-full" style={{ width: `${Math.min(pct, 100)}%`, background: pct >= 100 ? '#1B9C85' : '#FFB800' }} />
                                                </div>
                                                <span className={`text-xs font-medium ${pct >= 100 ? 'text-[#1B9C85]' : 'text-amber-500'}`}>{pct}%</span>
                                            </div>
                                        </td>
                                        <td className="py-3 text-sm text-slate-700 dark:text-slate-300">{agent.totalBookings}</td>
                                        <td className="py-3 text-sm font-medium text-slate-700 dark:text-slate-300">{agent.conversionRate}%</td>
                                        <td className="py-3"><Badge variant={agent.status as any}>{agent.status}</Badge></td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </Card>

                {/* Conversion Funnel */}
                <Card>
                    <CardHeader><CardTitle>Conversion Funnel (MTD)</CardTitle></CardHeader>
                    <div className="space-y-3 mt-2">
                        {funnelData.map((item, i) => {
                            const pct = Math.round((item.value / funnelData[0].value) * 100);
                            return (
                                <div key={item.name}>
                                    <div className="flex justify-between text-sm mb-1.5">
                                        <span className="text-slate-600 dark:text-slate-400">{item.name}</span>
                                        <span className="font-semibold text-slate-800 dark:text-slate-100">{item.value.toLocaleString()}</span>
                                    </div>
                                    <div className="h-7 bg-slate-100 dark:bg-[#1A2D45] rounded-lg overflow-hidden">
                                        <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ delay: i * 0.15, type: 'spring', stiffness: 80 }}
                                            className="h-full rounded-lg flex items-center justify-end pr-2"
                                            style={{ background: item.fill }}>
                                            <span className="text-white text-xs font-bold">{pct}%</span>
                                        </motion.div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Alerts */}
                    <div className="mt-6 space-y-2">
                        <div className="flex items-start gap-2 p-3 bg-amber-50 dark:bg-amber-900/10 rounded-xl">
                            <AlertCircle size={15} className="text-amber-600 flex-shrink-0 mt-0.5" />
                            <p className="text-xs text-amber-700 dark:text-amber-400">2 supplier contracts expiring in 60 days. Action required.</p>
                        </div>
                        <div className="flex items-start gap-2 p-3 bg-[#FF6B4A]/5 rounded-xl">
                            <ArrowUpRight size={15} className="text-[#FF6B4A] flex-shrink-0 mt-0.5" />
                            <p className="text-xs text-[#FF6B4A]">Q1 revenue target exceeded by 18.4% — on track for record year.</p>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
