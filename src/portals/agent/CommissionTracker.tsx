import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, CartesianGrid } from 'recharts';
import { DollarSign, Clock, CheckCircle, TrendingUp, Download } from 'lucide-react';
import { commissions } from '../../data/mockData';

import Badge from '../../components/ui/Badge';
import Card, { CardHeader, CardTitle } from '../../components/ui/Card';
import StatCard from '../../components/ui/StatCard';
import type { CommissionStatus } from '../../types';

const monthlyCommissions = [
    { month: 'Oct', amount: 8200 },
    { month: 'Nov', amount: 11400 },
    { month: 'Dec', amount: 14800 },
    { month: 'Jan', amount: 9600 },
    { month: 'Feb', amount: 12200 },
    { month: 'Mar', amount: 7400 },
];

const pieData = [
    { name: 'Paid', value: 920, color: '#1B9C85' },
    { name: 'Approved', value: 2840, color: '#FFB800' },
    { name: 'Pending', value: 1004, color: '#94a3b8' },
];

export default function CommissionTracker() {
    const [filter, setFilter] = useState<'all' | CommissionStatus>('all');

    const agentCommissions = commissions.filter(c => filter === 'all' || c.status === filter);

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-display font-bold text-3xl text-slate-800 dark:text-slate-100">Commission Tracker</h1>
                    <p className="text-slate-500 text-sm mt-1">Real-time earnings and payment visibility</p>
                </div>
                <button className="flex items-center gap-2 text-sm text-[#1B9C85] font-medium hover:underline">
                    <Download size={16} /> Export Report
                </button>
            </div>

            {/* KPI Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <StatCard label="Total Earned (YTD)" value={63600} prefix="$" change={18.4} icon={<DollarSign size={18} />} iconColor="text-[#1B9C85] bg-[#1B9C85]/10" />
                <StatCard label="Pending" value={1004} prefix="$" change={-3.2} icon={<Clock size={18} />} iconColor="text-[#FFB800] bg-[#FFB800]/10" delay={0.1} />
                <StatCard label="Approved" value={2840} prefix="$" change={12.1} icon={<CheckCircle size={18} />} iconColor="text-blue-500 bg-blue-50" delay={0.2} />
                <StatCard label="This Month" value={7400} prefix="$" change={-5.4} icon={<TrendingUp size={18} />} iconColor="text-[#FF6B4A] bg-[#FF6B4A]/10" delay={0.3} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                {/* Monthly Chart */}
                <Card className="lg:col-span-2">
                    <CardHeader><CardTitle>Monthly Commissions</CardTitle></CardHeader>
                    <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={monthlyCommissions}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" vertical={false} />
                            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
                            <Tooltip formatter={(v: any) => [`$${v.toLocaleString()}`, 'Commission']} contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }} />
                            <Bar dataKey="amount" fill="#1B9C85" radius={[6, 6, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>

                {/* Status Breakdown */}
                <Card>
                    <CardHeader><CardTitle>Status Breakdown</CardTitle></CardHeader>
                    <div className="flex justify-center my-2">
                        <PieChart width={160} height={160}>
                            <Pie data={pieData} cx={75} cy={75} innerRadius={45} outerRadius={70} dataKey="value" stroke="none">
                                {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                            </Pie>
                        </PieChart>
                    </div>
                    <div className="space-y-2">
                        {pieData.map(item => (
                            <div key={item.name} className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2">
                                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                                    <span className="text-slate-600 dark:text-slate-400">{item.name}</span>
                                </div>
                                <span className="font-semibold text-slate-800 dark:text-slate-100">${item.value.toLocaleString()}</span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            {/* Commission Table */}
            <Card>
                <CardHeader>
                    <CardTitle>Commission History</CardTitle>
                    <div className="flex gap-2">
                        {(['all', 'pending', 'approved', 'paid'] as const).map(f => (
                            <button key={f} onClick={() => setFilter(f)}
                                className={`px-3 py-1 rounded-lg text-xs font-medium capitalize transition-all ${filter === f ? 'bg-[#1B9C85] text-white' : 'bg-slate-100 dark:bg-[#1A2D45] text-slate-600 dark:text-slate-400'}`}>
                                {f}
                            </button>
                        ))}
                    </div>
                </CardHeader>
                <table className="w-full">
                    <thead>
                        <tr className="text-left border-b border-slate-100 dark:border-[#1A2D45]">
                            {['Booking Ref', 'Client', 'Amount', 'Status', 'Expected Date'].map(h => (
                                <th key={h} className="pb-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {agentCommissions.map((com, i) => (
                            <motion.tr key={com.id} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: i * 0.05 } }}
                                className="border-b border-slate-50 dark:border-[#1A2D45]/50 hover:bg-slate-50 dark:hover:bg-[#1A2D45]/30 transition-colors last:border-0">
                                <td className="py-3 text-sm font-mono text-[#1B9C85]">{com.bookingRef}</td>
                                <td className="py-3 text-sm text-slate-800 dark:text-slate-100">{com.customerName}</td>
                                <td className="py-3 text-sm font-bold text-slate-800 dark:text-slate-100">${com.amount.toLocaleString()}</td>
                                <td className="py-3"><Badge variant={com.status as CommissionStatus}>{com.status}</Badge></td>
                                <td className="py-3 text-sm text-slate-500">{com.paidDate ? `Paid ${new Date(com.paidDate).toLocaleDateString()}` : new Date(com.expectedDate).toLocaleDateString()}</td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </Card>
        </div>
    );
}
