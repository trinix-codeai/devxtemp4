import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Send, Eye, Download, Edit3, Check } from 'lucide-react';
import { quotations } from '../../data/mockData';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Card, { CardHeader, CardTitle } from '../../components/ui/Card';

export default function QuotationBuilder() {
    const [selected, setSelected] = useState(quotations[0].id);
    const [markup, setMarkup] = useState(10);
    const qt = quotations.find(q => q.id === selected);

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-display font-bold text-3xl text-slate-800 dark:text-slate-100">Quotations</h1>
                    <p className="text-slate-500 text-sm mt-1">{quotations.length} active quotations</p>
                </div>
                <Button variant="teal" icon={<Plus size={16} />}>New Quotation</Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Quotation List */}
                <div className="space-y-3">
                    {quotations.map(q => (
                        <motion.div key={q.id} whileHover={{ x: 2 }} onClick={() => setSelected(q.id)}
                            className={`rounded-2xl border p-4 cursor-pointer transition-all ${selected === q.id ? 'border-[#1B9C85] ring-1 ring-[#1B9C85]/30 bg-[#1B9C85]/5' : 'border-slate-100 dark:border-[#1A2D45] bg-white dark:bg-[#0D1B2E]'}`}>
                            <div className="flex items-start justify-between mb-2">
                                <span className="text-xs font-mono text-[#1B9C85]">{q.reference}</span>
                                <Badge variant={q.status as any}>{q.status}</Badge>
                            </div>
                            <h3 className="font-semibold text-sm text-slate-800 dark:text-slate-100 mb-1">{q.title}</h3>
                            <p className="text-xs text-slate-500 mb-2">{q.customerName}</p>
                            <div className="flex items-center justify-between">
                                <span className="font-display font-bold text-[#FF6B4A]">${q.total.toLocaleString()}</span>
                                <span className="text-xs text-slate-400">Valid until {new Date(q.validUntil).toLocaleDateString()}</span>
                            </div>
                            {q.viewedAt && (
                                <div className="mt-2 flex items-center gap-1 text-xs text-indigo-500">
                                    <Eye size={11} /> Client viewed {new Date(q.viewedAt).toLocaleDateString()}
                                </div>
                            )}
                        </motion.div>
                    ))}

                    {/* New blank quotation card */}
                    <button className="w-full rounded-2xl border-2 border-dashed border-slate-200 dark:border-[#1A2D45] p-4 text-slate-400 hover:border-[#1B9C85] hover:text-[#1B9C85] transition-all flex items-center gap-2 justify-center">
                        <Plus size={16} /> Create New Quotation
                    </button>
                </div>

                {/* Quotation Detail */}
                {qt && (
                    <div className="lg:col-span-2 space-y-4">
                        <Card>
                            <div className="flex items-start justify-between mb-5">
                                <div>
                                    <div className="text-xs text-slate-400 mb-1">{qt.reference}</div>
                                    <h2 className="font-display font-bold text-xl text-slate-800 dark:text-slate-100">{qt.title}</h2>
                                    <p className="text-slate-500 text-sm">For: {qt.customerName}</p>
                                </div>
                                <div className="flex gap-2">
                                    <Button variant="ghost" size="sm" icon={<Edit3 size={14} />}>Edit</Button>
                                    <Button variant="ghost" size="sm" icon={<Download size={14} />}>PDF</Button>
                                    <Button variant="teal" size="sm" icon={<Send size={14} />}>Send</Button>
                                </div>
                            </div>

                            {/* Line Items */}
                            <table className="w-full mb-4">
                                <thead>
                                    <tr className="text-left border-b border-slate-100 dark:border-[#1A2D45]">
                                        <th className="pb-2 text-xs font-semibold text-slate-500 uppercase">Item</th>
                                        <th className="pb-2 text-xs font-semibold text-slate-500 uppercase text-right">Qty</th>
                                        <th className="pb-2 text-xs font-semibold text-slate-500 uppercase text-right">Unit</th>
                                        <th className="pb-2 text-xs font-semibold text-slate-500 uppercase text-right">Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {qt.items.map(item => (
                                        <tr key={item.id} className="border-b border-slate-50 dark:border-[#1A2D45]/50">
                                            <td className="py-3">
                                                <div className="text-sm font-medium text-slate-800 dark:text-slate-100">{item.name}</div>
                                                {item.description && <div className="text-xs text-slate-400">{item.description}</div>}
                                            </td>
                                            <td className="py-3 text-sm text-slate-600 dark:text-slate-400 text-right">{item.quantity}</td>
                                            <td className="py-3 text-sm text-slate-600 dark:text-slate-400 text-right">${item.unitPrice.toLocaleString()}</td>
                                            <td className="py-3 text-sm font-semibold text-slate-800 dark:text-slate-100 text-right">${item.total.toLocaleString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            {/* Pricing Summary */}
                            <div className="bg-slate-50 dark:bg-[#1A2D45]/50 rounded-xl p-4 space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Subtotal</span>
                                    <span>${qt.subtotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-slate-500">Markup ({markup}%)</span>
                                    <div className="flex items-center gap-2">
                                        <input type="range" min="5" max="25" value={markup} onChange={e => setMarkup(+e.target.value)} className="w-20 accent-[#1B9C85]" />
                                        <span className="text-[#1B9C85] font-semibold">${Math.round(qt.subtotal * markup / 100).toLocaleString()}</span>
                                    </div>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Discount</span>
                                    <span className="text-red-500">-${qt.discount.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between font-bold text-base pt-2 border-t border-slate-200 dark:border-[#1A2D45]">
                                    <span className="text-slate-800 dark:text-slate-100">Total</span>
                                    <span className="text-[#FF6B4A]">${(qt.subtotal + Math.round(qt.subtotal * markup / 100) - qt.discount).toLocaleString()}</span>
                                </div>
                            </div>
                        </Card>

                        {/* Status Tracking */}
                        <Card>
                            <CardHeader><CardTitle>Quote Tracking</CardTitle></CardHeader>
                            <div className="flex items-center gap-3">
                                {[
                                    { label: 'Created', date: qt.createdAt, done: true },
                                    { label: 'Sent', date: qt.sentAt, done: !!qt.sentAt },
                                    { label: 'Viewed', date: qt.viewedAt, done: !!qt.viewedAt },
                                    { label: 'Decision', date: null, done: qt.status === 'accepted' || qt.status === 'rejected' },
                                ].map((step, i, arr) => (
                                    <div key={step.label} className="flex items-center gap-3 flex-1">
                                        <div className="flex flex-col items-center">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step.done ? 'bg-[#1B9C85] text-white' : 'bg-slate-200 dark:bg-[#1A2D45] text-slate-400'}`}>
                                                {step.done ? <Check size={14} /> : <span className="text-xs font-bold">{i + 1}</span>}
                                            </div>
                                            <div className="text-xs text-slate-500 mt-1 whitespace-nowrap">{step.label}</div>
                                            {step.date && <div className="text-xs text-slate-400">{new Date(step.date).toLocaleDateString()}</div>}
                                        </div>
                                        {i < arr.length - 1 && <div className={`flex-1 h-0.5 ${step.done ? 'bg-[#1B9C85]' : 'bg-slate-200 dark:bg-[#1A2D45]'} mb-4`} />}
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>
                )}
            </div>
        </div>
    );
}
