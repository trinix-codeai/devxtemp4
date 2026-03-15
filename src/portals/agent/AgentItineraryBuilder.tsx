import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Save, Share2, Copy, MapPin, GripVertical, Trash2 } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card, { CardHeader, CardTitle } from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

const templates = [
    { id: 't1', name: 'Luxury Maldives 7N', destination: 'Maldives', days: 7, tags: ['luxury', 'beach'] },
    { id: 't2', name: 'Santorini Romance 8N', destination: 'Greece', days: 8, tags: ['honeymoon', 'romantic'] },
    { id: 't3', name: 'Tokyo Culture Explorer', destination: 'Japan', days: 10, tags: ['culture', 'asia'] },
    { id: 't4', name: 'Swiss Alps Winter', destination: 'Switzerland', days: 7, tags: ['ski', 'winter'] },
];

const days = [
    { day: 1, items: [{ id: 'i1', type: 'flight', text: 'Business Class to Athens (EK204)', icon: '✈️', cost: 4200 }, { id: 'i2', type: 'hotel', text: 'Check-in: Caldera View Villa', icon: '🏨', cost: 890 }] },
    { day: 2, items: [{ id: 'i3', type: 'activity', text: 'Private Sunset Catamaran Cruise', icon: '⛵', cost: 680 }, { id: 'i4', type: 'restaurant', text: 'Dinner at Selene (Michelin)', icon: '🍽️', cost: 220 }] },
    { day: 3, items: [{ id: 'i5', type: 'activity', text: 'Akrotiri Archaeological Site', icon: '🏛️', cost: 45 }, { id: 'i6', type: 'transport', text: 'ATV Tour of the Island', icon: '🏍️', cost: 120 }] },
];

export default function AgentItineraryBuilder() {
    const [title, setTitle] = useState('Santorini Honeymoon — Emma & John');
    const [client, setClient] = useState('Emma Thompson');
    const [showTemplates, setShowTemplates] = useState(false);

    const totalCost = days.flatMap(d => d.items).reduce((s, i) => s + i.cost, 0);

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1 flex-wrap">
                        <input value={title} onChange={e => setTitle(e.target.value)}
                            className="font-display font-bold text-2xl text-slate-800 dark:text-slate-100 bg-transparent border-b-2 border-transparent hover:border-slate-200 focus:border-[#1B9C85] focus:outline-none transition-colors" />
                        <Badge variant="draft">Draft</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                        <span>Client: </span>
                        <input value={client} onChange={e => setClient(e.target.value)}
                            className="text-[#1B9C85] bg-transparent focus:outline-none underline-offset-2 hover:underline" />
                        <span>·</span>
                        <span>{days.length} days</span>
                        <span>·</span>
                        <span>${totalCost.toLocaleString()} cost price</span>
                    </div>
                </div>
                <div className="flex gap-2 flex-wrap">
                    <Button variant="ghost" size="sm" icon={<Copy size={14} />} onClick={() => setShowTemplates(!showTemplates)}>Templates</Button>
                    <Button variant="ghost" size="sm" icon={<Share2 size={14} />}>Share with Client</Button>
                    <Button variant="teal" size="sm" icon={<Save size={14} />}>Save</Button>
                    <Button variant="primary" size="sm">Convert to Booking</Button>
                </div>
            </div>

            {/* Template Library */}
            {showTemplates && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                    {templates.map(t => (
                        <button key={t.id} onClick={() => setShowTemplates(false)}
                            className="bg-white dark:bg-[#0D1B2E] rounded-xl border border-slate-100 dark:border-[#1A2D45] p-4 text-left hover:border-[#1B9C85] transition-all group">
                            <div className="flex items-center gap-1 mb-1">
                                <MapPin size={12} className="text-slate-400" />
                                <span className="text-xs text-slate-400">{t.destination}</span>
                            </div>
                            <div className="font-semibold text-sm text-slate-800 dark:text-slate-100 group-hover:text-[#1B9C85] mb-1">{t.name}</div>
                            <div className="text-xs text-slate-500">{t.days} days</div>
                            <div className="flex gap-1 mt-2 flex-wrap">
                                {t.tags.map(tag => <span key={tag} className="text-xs bg-slate-100 dark:bg-[#1A2D45] text-slate-500 px-2 py-0.5 rounded-full">{tag}</span>)}
                            </div>
                        </button>
                    ))}
                </motion.div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Timeline */}
                <div className="lg:col-span-2 space-y-4">
                    {days.map((day) => (
                        <Card key={day.day}>
                            <CardHeader>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-gradient-to-br from-[#1B9C85] to-[#0A2647] text-white rounded-xl flex items-center justify-center text-sm font-bold">{day.day}</div>
                                    <CardTitle>Day {day.day}</CardTitle>
                                </div>
                                <Button variant="ghost" size="xs" icon={<Plus size={13} />}>Add</Button>
                            </CardHeader>
                            <div className="space-y-2">
                                {day.items.map(item => (
                                    <div key={item.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-[#1A2D45] group transition-colors">
                                        <GripVertical size={16} className="text-slate-300 cursor-grab flex-shrink-0" />
                                        <span className="text-xl flex-shrink-0">{item.icon}</span>
                                        <span className="flex-1 text-sm text-slate-700 dark:text-slate-300">{item.text}</span>
                                        <span className="text-sm text-slate-500 flex-shrink-0">${item.cost.toLocaleString()}</span>
                                        <button className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-500 transition-all">
                                            <Trash2 size={13} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    ))}

                    <button className="w-full py-4 rounded-2xl border-2 border-dashed border-slate-200 dark:border-[#1A2D45] text-slate-400 hover:border-[#1B9C85] hover:text-[#1B9C85] transition-all flex items-center gap-2 justify-center">
                        <Plus size={16} /> Add Day
                    </button>
                </div>

                {/* Sidebar */}
                <div className="space-y-4">
                    <Card>
                        <CardHeader><CardTitle>Pricing</CardTitle></CardHeader>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-slate-500">Cost Price</span>
                                <span className="font-semibold">${totalCost.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-slate-500">Markup (12%)</span>
                                <span className="font-semibold text-[#1B9C85]">+${Math.round(totalCost * 0.12).toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between pt-2 border-t border-slate-100 dark:border-[#1A2D45] font-bold">
                                <span>Client Price</span>
                                <span className="text-[#FF6B4A]">${(totalCost + Math.round(totalCost * 0.12)).toLocaleString()}</span>
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <CardHeader><CardTitle>Routing Check</CardTitle></CardHeader>
                        <div className="space-y-2">
                            {[
                                { text: 'Logical destination flow', ok: true },
                                { text: 'No tight connections (<2h)', ok: true },
                                { text: 'Hotel check-in alignment', ok: true },
                                { text: 'Transfer times confirmed', ok: false },
                            ].map(check => (
                                <div key={check.text} className={`flex items-center gap-2 text-xs ${check.ok ? 'text-slate-600 dark:text-slate-400' : 'text-amber-600'}`}>
                                    <span>{check.ok ? '✅' : '⚠️'}</span>
                                    {check.text}
                                </div>
                            ))}
                        </div>
                    </Card>

                    <Card>
                        <CardHeader><CardTitle>Client Actions</CardTitle></CardHeader>
                        <div className="space-y-2">
                            <Button variant="ghost" fullWidth size="sm" icon={<Share2 size={14} />}>Share for Approval</Button>
                            <Button variant="outline" fullWidth size="sm">Download PDF</Button>
                            <Button variant="primary" fullWidth size="sm">Convert to Booking</Button>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
