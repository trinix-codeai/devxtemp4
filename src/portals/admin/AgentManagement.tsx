import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Users, TrendingUp, Award, UserPlus, Settings, Eye } from 'lucide-react';
import { agents } from '../../data/mockData';
import Card, { CardHeader, CardTitle } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import StatCard from '../../components/ui/StatCard';
import Button from '../../components/ui/Button';

const teamData = [
    { team: 'Luxury', revenue: 1240, target: 1500, agents: 3 },
    { team: 'Corporate', revenue: 1890, target: 2000, agents: 4 },
    { team: 'Asia Pac', revenue: 890, target: 1200, agents: 2 },
    { team: 'Europe', revenue: 720, target: 1000, agents: 3 },
    { team: 'Africa', revenue: 580, target: 800, agents: 2 },
];

export default function AgentManagement() {
    const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
    const agent = agents.find(a => a.id === selectedAgent);
    console.log(agent);

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-display font-bold text-3xl text-slate-800 dark:text-slate-100">Agent Management</h1>
                    <p className="text-slate-500 text-sm mt-1">{agents.length} agents across {teamData.length} teams</p>
                </div>
                <Button variant="secondary" icon={<UserPlus size={16} />}>Add Agent</Button>
            </div>

            {/* Summary KPIs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <StatCard label="Total Agents" value={agents.length} change={12.5} icon={<Users size={18} />} iconColor="text-[#0A2647] bg-[#0A2647]/10" />
                <StatCard label="Active Now" value={agents.filter(a => a.status === 'active').length} change={0} icon={<TrendingUp size={18} />} iconColor="text-[#1B9C85] bg-[#1B9C85]/10" delay={0.1} />
                <StatCard label="On Leave" value={agents.filter(a => a.status === 'on-leave').length} change={0} icon={<Users size={18} />} iconColor="text-amber-500 bg-amber-50" delay={0.2} />
                <StatCard label="Avg Conversion" value="66.6%" change={3.2} icon={<Award size={18} />} iconColor="text-[#FFB800] bg-[#FFB800]/10" delay={0.3} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Team Performance Chart */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Team Revenue vs Target</CardTitle>
                        <select className="text-xs border border-slate-200 dark:border-[#1A2D45] rounded-lg px-2 py-1 bg-white dark:bg-[#0D1B2E] text-slate-500">
                            <option>This Month</option><option>This Quarter</option>
                        </select>
                    </CardHeader>
                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={teamData} barGap={6}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
                            <XAxis dataKey="team" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}k`} />
                            <Tooltip formatter={(v: any) => [`$${(Number(v) * 1000).toLocaleString()}`, '']} contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }} />
                            <Bar dataKey="target" fill="rgba(10,38,71,0.15)" radius={[4, 4, 0, 0]} name="Target" />
                            <Bar dataKey="revenue" fill="#1B9C85" radius={[4, 4, 0, 0]} name="Revenue" />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>

                {/* Quick Stats */}
                <Card>
                    <CardHeader><CardTitle>Quick Overview</CardTitle></CardHeader>
                    <div className="space-y-3">
                        {agents.slice(0, 5).map(a => {
                            const pct = Math.round((a.totalRevenue / a.targetRevenue) * 100);
                            return (
                                <div key={a.id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-[#1A2D45] cursor-pointer transition-colors" onClick={() => setSelectedAgent(a.id)}>
                                    <img src={a.avatar} className="w-8 h-8 rounded-full flex-shrink-0" alt={a.name} />
                                    <div className="flex-1 min-w-0">
                                        <div className="text-sm font-medium text-slate-800 dark:text-slate-100">{a.name}</div>
                                        <div className="h-1.5 bg-slate-100 dark:bg-[#1A2D45] rounded-full mt-1 overflow-hidden">
                                            <div className="h-full rounded-full" style={{ width: `${Math.min(pct, 100)}%`, background: pct >= 100 ? '#1B9C85' : '#FFB800' }} />
                                        </div>
                                    </div>
                                    <span className={`text-xs font-semibold ${pct >= 100 ? 'text-[#1B9C85]' : 'text-amber-500'}`}>{pct}%</span>
                                </div>
                            );
                        })}
                    </div>
                </Card>
            </div>

            {/* Full Agent Table */}
            <Card className="mt-6">
                <CardHeader>
                    <CardTitle>All Agents</CardTitle>
                    <Button variant="ghost" size="xs" icon={<Settings size={14} />}>Configure Columns</Button>
                </CardHeader>
                <table className="w-full">
                    <thead>
                        <tr className="text-left border-b border-slate-100 dark:border-[#1A2D45]">
                            {['Agent', 'Team', 'Bookings', 'Revenue', 'Commission', 'Conv. Rate', 'Clients', 'Status', ''].map(h => (
                                <th key={h} className="pb-3 text-xs font-semibold text-slate-400 uppercase tracking-wider pr-4">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {agents.map((a, i) => (
                            <motion.tr key={a.id} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: i * 0.06 } }}
                                className="border-b border-slate-50 dark:border-[#1A2D45]/50 hover:bg-slate-50 dark:hover:bg-[#1A2D45]/30 transition-colors last:border-0">
                                <td className="py-4 pr-4">
                                    <div className="flex items-center gap-3">
                                        <img src={a.avatar} className="w-9 h-9 rounded-full" alt={a.name} />
                                        <div>
                                            <div className="text-sm font-medium text-slate-800 dark:text-slate-100">{a.name}</div>
                                            <div className="text-xs text-slate-400">{a.email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-4 pr-4 text-sm text-slate-600 dark:text-slate-400">{a.team}</td>
                                <td className="py-4 pr-4 text-sm font-medium text-slate-800 dark:text-slate-100">{a.totalBookings}</td>
                                <td className="py-4 pr-4 text-sm font-bold text-slate-800 dark:text-slate-100">${(a.totalRevenue / 1000).toFixed(0)}k</td>
                                <td className="py-4 pr-4 text-sm text-[#1B9C85] font-medium">${(a.totalCommission / 1000).toFixed(0)}k</td>
                                <td className="py-4 pr-4 text-sm text-slate-700 dark:text-slate-300">{a.conversionRate}%</td>
                                <td className="py-4 pr-4 text-sm text-slate-700 dark:text-slate-300">{a.activeClients}</td>
                                <td className="py-4 pr-4"><Badge variant={a.status as any}>{a.status}</Badge></td>
                                <td className="py-4">
                                    <Button variant="ghost" size="xs" icon={<Eye size={13} />}>View</Button>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </Card>
        </div>
    );
}
