import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowUpRight, ArrowDownRight, Download, Filter, FileText, CreditCard, Building2, TrendingUp } from 'lucide-react';
import { revenueData } from '../../data/mockData';
import Card, { CardHeader, CardTitle } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';

const transactions = [
    { id: 'TRX-1029', date: '2026-03-15T10:30:00Z', type: 'incoming', amount: 12500, status: 'completed', entity: 'Client: Emma Thompson', ref: 'BK-8821' },
    { id: 'TRX-1028', date: '2026-03-14T15:45:00Z', type: 'outgoing', amount: 8400, status: 'completed', entity: 'Supplier: Marriott Int.', ref: 'INV-204' },
    { id: 'TRX-1027', date: '2026-03-14T09:12:00Z', type: 'incoming', amount: 3200, status: 'pending', entity: 'Agent: Sarah Chen', ref: 'COM-992' },
    { id: 'TRX-1026', date: '2026-03-13T16:20:00Z', type: 'outgoing', amount: 1540, status: 'completed', entity: 'Supplier: Delta Airlines', ref: 'INV-203' },
    { id: 'TRX-1025', date: '2026-03-12T11:05:00Z', type: 'incoming', amount: 28900, status: 'completed', entity: 'Corporate: TechCorp Inc', ref: 'BK-8819' },
];

export default function Financials() {
    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-display font-bold text-3xl text-slate-800 dark:text-slate-100">Financial Management</h1>
                    <p className="text-slate-500 text-sm mt-1">Cash flow, ledger, and reconciliation</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" icon={<Download size={16} />}>Export CSV</Button>
                    <Button variant="primary" icon={<CreditCard size={16} />}>Process Payment</Button>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                {[
                    { label: 'Operating Balance', val: '$1.42M', inc: true, pct: '4.2%', icon: <Building2 size={18} /> },
                    { label: 'Outstanding Receivables', val: '$425K', inc: false, pct: '1.5%', icon: <ArrowDownRight size={18} /> },
                    { label: 'Outstanding Payables', val: '$280K', inc: true, pct: '8.4%', icon: <ArrowUpRight size={18} /> },
                    { label: 'Projected Monthly Margin', val: '14.8%', inc: true, pct: '2.1%', icon: <TrendingUp size={18} /> },
                ].map((s, i) => (
                    <Card key={i} className="p-4">
                        <div className="flex items-center gap-3 mb-2 text-slate-500">
                            {s.icon} <span className="text-sm font-medium">{s.label}</span>
                        </div>
                        <div className="flex items-end gap-2">
                            <span className="font-display font-bold text-2xl text-slate-800 dark:text-slate-100">{s.val}</span>
                            <span className={`text-xs font-semibold mb-1 ${s.inc ? 'text-[#1B9C85]' : 'text-amber-500'}`}>
                                {s.inc ? '↑' : '↓'} {s.pct}
                            </span>
                        </div>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <Card className="lg:col-span-2">
                    <CardHeader><CardTitle>Cash Flow Trend (30 Days)</CardTitle></CardHeader>
                    <ResponsiveContainer width="100%" height={240}>
                        <LineChart data={revenueData.slice(-6)}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" vertical={false} />
                            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fontSize: 11, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
                            <Tooltip formatter={(v: any) => [`$${v.toLocaleString()}`, 'Amount']} contentStyle={{ borderRadius: 12, border: 'none' }} />
                            <Line type="monotone" dataKey="revenue" stroke="#1B9C85" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} name="Inflow" />
                            <Line type="monotone" dataKey="target" stroke="#FF6B4A" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} name="Outflow" />
                        </LineChart>
                    </ResponsiveContainer>
                </Card>

                <Card>
                    <CardHeader><CardTitle>Action Needed</CardTitle></CardHeader>
                    <div className="space-y-3">
                        <div className="p-3 bg-amber-50 dark:bg-amber-900/10 rounded-xl border border-amber-100 dark:border-amber-900/30">
                            <div className="flex items-center justify-between mb-1">
                                <span className="text-sm font-bold text-amber-800 dark:text-amber-400">Supplier Payments</span>
                                <Badge variant="pending">12 Due</Badge>
                            </div>
                            <p className="text-xs text-amber-600 dark:text-amber-500 mb-2">Totaling $145,200 due within 48 hours.</p>
                            <Button variant="outline" size="xs" className="w-full bg-white dark:bg-transparent">Review Batches</Button>
                        </div>
                        <div className="p-3 bg-red-50 dark:bg-red-900/10 rounded-xl border border-red-100 dark:border-red-900/30">
                            <div className="flex items-center justify-between mb-1">
                                <span className="text-sm font-bold text-red-800 dark:text-red-400">Overdue Invoices</span>
                                <Badge variant="cancelled">3 Late</Badge>
                            </div>
                            <p className="text-xs text-red-600 dark:text-red-500 mb-2">Corporate clients exceeding net-30 terms.</p>
                            <Button variant="outline" size="xs" className="w-full bg-white dark:bg-transparent">Send Reminders</Button>
                        </div>
                    </div>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Transactions</CardTitle>
                    <div className="flex gap-2">
                        <Button variant="ghost" size="xs" icon={<Filter size={14} />}>Filter</Button>
                    </div>
                </CardHeader>
                <table className="w-full">
                    <thead>
                        <tr className="text-left border-b border-slate-100 dark:border-[#1A2D45]">
                            {['ID / Date', 'Entity', 'Reference', 'Amount', 'Status', ''].map(h => (
                                <th key={h} className="pb-3 text-xs font-semibold text-slate-400 uppercase">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {transactions.map((trx, i) => (
                            <motion.tr key={trx.id} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: i * 0.05 } }}
                                className="border-b border-slate-50 dark:border-[#1A2D45]/50 hover:bg-slate-50 dark:hover:bg-[#1A2D45]/30">
                                <td className="py-3">
                                    <div className="text-sm font-mono font-medium text-slate-800 dark:text-slate-100">{trx.id}</div>
                                    <div className="text-xs text-slate-400">{new Date(trx.date).toLocaleString()}</div>
                                </td>
                                <td className="py-3 text-sm text-slate-700 dark:text-slate-300">{trx.entity}</td>
                                <td className="py-3 text-sm text-slate-500">{trx.ref}</td>
                                <td className="py-3">
                                    <span className={`text-sm font-bold ${trx.type === 'incoming' ? 'text-[#1B9C85]' : 'text-slate-800 dark:text-slate-100'}`}>
                                        {trx.type === 'incoming' ? '+' : '-'}${trx.amount.toLocaleString()}
                                    </span>
                                </td>
                                <td className="py-3"><Badge variant={trx.status as any}>{trx.status}</Badge></td>
                                <td className="py-3 text-right">
                                    <Button variant="ghost" size="xs" icon={<FileText size={14} />}>Receipt</Button>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </Card>
        </div>
    );
}
