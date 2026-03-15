import { motion } from 'framer-motion';
import { ShieldCheck, AlertTriangle, CheckCircle, FileText, Search, Filter, Lock, Eye } from 'lucide-react';
import Card, { CardHeader, CardTitle } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

const complianceChecks = [
    { id: 'C-001', area: 'Supplier Liability Insurance', status: 'valid', expiry: '2026-12-01', risk: 'low', entity: 'All Major Hotels' },
    { id: 'C-002', area: 'Agent Licensing (IATA)', status: 'warning', expiry: '2026-04-15', risk: 'medium', entity: 'Team Europe (3 Agents)' },
    { id: 'C-003', area: 'Data Privacy (GDPR)', status: 'valid', expiry: '2027-01-01', risk: 'low', entity: 'System Wide' },
    { id: 'C-004', area: 'Payment Gateway PCI DSS', status: 'valid', expiry: '2026-08-20', risk: 'low', entity: 'Stripe Integration' },
    { id: 'C-005', area: 'Aviation Bond (ATOL)', status: 'critical', expiry: '2026-03-30', risk: 'high', entity: 'UK Operations' },
];

export default function Compliance() {
    return (
        <div className="p-6 max-w-7xl mx-auto space-y-6">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-display font-bold text-3xl text-slate-800 dark:text-slate-100">Compliance & Security</h1>
                    <p className="text-slate-500 text-sm mt-1">Monitor regulatory adherence and system security posture</p>
                </div>
                <Button variant="primary" icon={<ShieldCheck size={16} />}>Run Audit Scan</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-gradient-to-br from-[#1B9C85] to-[#0A2647] text-white overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-4 opacity-20">
                        <ShieldCheck size={100} />
                    </div>
                    <div className="p-6 relative z-10">
                        <div className="text-white/80 text-sm font-medium mb-1">System Health Score</div>
                        <div className="text-5xl font-display font-bold mb-4">98<span className="text-2xl text-white/60">/100</span></div>
                        <div className="flex items-center gap-2 text-sm text-white/90 bg-white/10 w-fit px-3 py-1.5 rounded-full backdrop-blur-md border border-white/20">
                            <CheckCircle size={14} className="text-green-300" /> All core systems secure
                        </div>
                    </div>
                </Card>

                <Card className="md:col-span-2">
                    <CardHeader><CardTitle>Action Required</CardTitle></CardHeader>
                    <div className="flex flex-col gap-3">
                        <div className="flex items-start gap-4 p-4 rounded-xl border border-red-100 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10">
                            <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg text-red-600 dark:text-red-400 mt-0.5">
                                <AlertTriangle size={20} />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">ATOL Bond Renewal Approaching</h3>
                                <p className="text-xs text-slate-500 mt-1 mb-3">UK Operations aviation bond expires in less than 30 days. Immediate action required to prevent booking suspension.</p>
                                <div className="flex gap-2">
                                    <Button variant="primary" size="xs">Initiate Renewal</Button>
                                    <Button variant="ghost" size="xs">View Document</Button>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-start gap-4 p-4 rounded-xl border border-amber-100 dark:border-amber-900/30 bg-amber-50 dark:bg-amber-900/10">
                            <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg text-amber-600 dark:text-amber-400 mt-0.5">
                                <FileText size={20} />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Agent License Updates (IATA)</h3>
                                <p className="text-xs text-slate-500 mt-1 mb-2">3 agents in Team Europe require IATA license re-certification before April 15th.</p>
                                <Button variant="outline" size="xs">Notify Agents</Button>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Compliance Directory</CardTitle>
                    <div className="flex gap-2">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                            <input
                                type="text"
                                placeholder="Search records..."
                                className="pl-8 pr-3 py-1.5 bg-slate-50 dark:bg-[#1A2D45]/50 border-none rounded-lg text-xs outline-none focus:ring-1 focus:ring-[#0A2647] text-slate-800 dark:text-slate-100"
                            />
                        </div>
                        <Button variant="ghost" size="xs" icon={<Filter size={14} />}>Filter</Button>
                    </div>
                </CardHeader>
                <table className="w-full">
                    <thead>
                        <tr className="text-left border-b border-slate-100 dark:border-[#1A2D45]">
                            {['ID', 'Compliance Area', 'Applicable Entity', 'Expiry Date', 'Risk Level', 'Status', ''].map(h => (
                                <th key={h} className="pb-3 text-xs font-semibold text-slate-400 uppercase tracking-wider pr-4">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {complianceChecks.map((doc, i) => (
                            <motion.tr key={doc.id} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: i * 0.05 } }}
                                className="border-b border-slate-50 dark:border-[#1A2D45]/50 hover:bg-slate-50 dark:hover:bg-[#1A2D45]/30">
                                <td className="py-4 pr-4 text-xs font-mono font-medium text-slate-500">{doc.id}</td>
                                <td className="py-4 pr-4">
                                    <div className="text-sm font-medium text-slate-800 dark:text-slate-100 flex items-center gap-2">
                                        {doc.area.includes('Payment') && <Lock size={14} className="text-slate-400" />}
                                        {doc.area}
                                    </div>
                                </td>
                                <td className="py-4 pr-4 text-sm text-slate-600 dark:text-slate-400">{doc.entity}</td>
                                <td className="py-4 pr-4 text-sm font-medium text-slate-700 dark:text-slate-300">
                                    {new Date(doc.expiry).toLocaleDateString()}
                                </td>
                                <td className="py-4 pr-4">
                                    <span className={`text-xs font-semibold px-2 py-1 rounded-md ${doc.risk === 'low' ? 'bg-slate-100 text-slate-600 dark:bg-[#1A2D45] dark:text-slate-300' : doc.risk === 'medium' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30' : 'bg-red-100 text-red-700 dark:bg-red-900/30'}`}>
                                        {doc.risk.toUpperCase()}
                                    </span>
                                </td>
                                <td className="py-4 pr-4">
                                    {doc.status === 'valid' ? <Badge variant="completed">Valid</Badge> :
                                        doc.status === 'warning' ? <Badge variant="pending">Warning</Badge> :
                                            <Badge variant="cancelled">Critical</Badge>}
                                </td>
                                <td className="py-4 text-right">
                                    <Button variant="ghost" size="xs" icon={<Eye size={14} />}>Inspect</Button>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </Card>
        </div>
    );
}
