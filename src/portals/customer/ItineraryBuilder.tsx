import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, GripVertical, Trash2, Clock, Download, Share2, Sparkles } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card, { CardHeader, CardTitle } from '../../components/ui/Card';

const activityTypes = [
    { type: 'flight', icon: '✈️', color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600' },
    { type: 'hotel', icon: '🏨', color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600' },
    { type: 'activity', icon: '🎯', color: 'bg-[#FF6B4A]/10 text-[#FF6B4A]' },
    { type: 'restaurant', icon: '🍽️', color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-600' },
    { type: 'transport', icon: '🚗', color: 'bg-slate-100 dark:bg-slate-800 text-slate-600' },
];

interface Activity { id: string; time: string; title: string; type: string; duration: string; cost: number; }
interface Day { day: number; date: string; activities: Activity[]; }

const initialDays: Day[] = [
    {
        day: 1, date: 'Day 1 – Arrival', activities: [
            { id: 'a1', time: '14:00', title: 'Check-in to Hotel Caldera Suites', type: 'hotel', duration: 'All day', cost: 450 },
            { id: 'a2', time: '19:00', title: 'Welcome Dinner at Sunset Restaurant', type: 'restaurant', duration: '2h', cost: 120 },
        ]
    },
    {
        day: 2, date: 'Day 2 – Exploration', activities: [
            { id: 'a3', time: '09:00', title: 'Private Caldera Tour', type: 'activity', duration: '4h', cost: 280 },
            { id: 'a4', time: '15:00', title: 'Oia Village Walking Tour', type: 'activity', duration: '3h', cost: 85 },
            { id: 'a5', time: '20:00', title: 'Sunset Watching at Oia', type: 'activity', duration: '1.5h', cost: 0 },
        ]
    },
    {
        day: 3, date: 'Day 3 – Adventure', activities: [
            { id: 'a6', time: '08:00', title: 'Private Catamaran Cruise', type: 'activity', duration: '8h', cost: 650 },
        ]
    },
];

export default function ItineraryBuilder() {
    const [days, setDays] = useState<Day[]>(initialDays);
    const [title, setTitle] = useState('Santorini Honeymoon 2026');
    const [aiPrompt, setAiPrompt] = useState('');
    const [generating, setGenerating] = useState(false);

    const totalCost = days.flatMap(d => d.activities).reduce((s, a) => s + a.cost, 0);
    const totalActivities = days.flatMap(d => d.activities).length;

    const removeActivity = (dayIdx: number, actId: string) => {
        setDays(prev => prev.map((d, i) => i === dayIdx ? { ...d, activities: d.activities.filter(a => a.id !== actId) } : d));
    };

    const handleGenerate = async () => {
        setGenerating(true);
        await new Promise(r => setTimeout(r, 1500));
        setGenerating(false);
    };

    const getTypeConfig = (type: string) => activityTypes.find(t => t.type === type) || activityTypes[2];

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
                <div>
                    <input value={title} onChange={e => setTitle(e.target.value)}
                        className="font-display font-bold text-3xl text-slate-800 dark:text-slate-100 bg-transparent border-b-2 border-transparent hover:border-slate-200 focus:border-[#1B9C85] focus:outline-none w-full max-w-xl transition-colors" />
                    <p className="text-slate-500 mt-1">{days.length} days · {totalActivities} activities · ${totalCost.toLocaleString()} estimated</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="ghost" size="sm" icon={<Share2 size={16} />}>Share</Button>
                    <Button variant="outline" size="sm" icon={<Download size={16} />}>Export PDF</Button>
                    <Button variant="teal" size="sm" icon={<Plus size={16} />}>Add Day</Button>
                </div>
            </div>

            {/* AI Generator */}
            <motion.div className="bg-gradient-to-r from-[#0A2647] to-[#1B9C85] rounded-2xl p-5 mb-8 text-white">
                <div className="flex items-center gap-2 mb-3">
                    <Sparkles size={18} className="text-[#FFB800]" />
                    <span className="font-semibold">AI Itinerary Generator</span>
                </div>
                <div className="flex gap-3">
                    <input value={aiPrompt} onChange={e => setAiPrompt(e.target.value)}
                        placeholder='e.g. "Add a wine tasting tour on day 2 afternoon..."'
                        className="flex-1 bg-white/15 rounded-xl px-4 py-2.5 text-sm placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 border border-white/20" />
                    <Button variant="primary" size="md" loading={generating} onClick={handleGenerate}>
                        {generating ? 'Generating...' : 'Generate'}
                    </Button>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Day-by-Day Timeline */}
                <div className="lg:col-span-2 space-y-6">
                    {days.map((day, dayIdx) => (
                        <motion.div key={day.day} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: dayIdx * 0.1 }}>
                            <Card>
                                <CardHeader>
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-[#0A2647] text-white rounded-xl flex items-center justify-center text-sm font-bold">{day.day}</div>
                                        <CardTitle>{day.date}</CardTitle>
                                    </div>
                                    <Button variant="ghost" size="xs" icon={<Plus size={13} />}>Add</Button>
                                </CardHeader>
                                <div className="space-y-3">
                                    <AnimatePresence>
                                        {day.activities.map(activity => {
                                            const config = getTypeConfig(activity.type);
                                            return (
                                                <motion.div key={activity.id} layout initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
                                                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-[#1A2D45] group transition-colors">
                                                    <GripVertical size={18} className="text-slate-300 mt-0.5 cursor-grab flex-shrink-0" />
                                                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-lg ${config.color}`}>
                                                        {config.icon}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-2 text-xs text-slate-500 mb-0.5">
                                                            <Clock size={11} /> {activity.time} · {activity.duration}
                                                        </div>
                                                        <div className="font-medium text-sm text-slate-800 dark:text-slate-100 truncate">{activity.title}</div>
                                                    </div>
                                                    <div className="flex items-center gap-2 flex-shrink-0">
                                                        {activity.cost > 0 && <span className="text-xs text-slate-500">${activity.cost}</span>}
                                                        <button onClick={() => removeActivity(dayIdx, activity.id)}
                                                            className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-100 rounded-lg transition-all">
                                                            <Trash2 size={14} className="text-red-500" />
                                                        </button>
                                                    </div>
                                                </motion.div>
                                            );
                                        })}
                                    </AnimatePresence>
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Summary Sidebar */}
                <div className="space-y-4">
                    <Card>
                        <CardHeader><CardTitle>Trip Summary</CardTitle></CardHeader>
                        <div className="space-y-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Duration</span>
                                <span className="font-medium text-slate-800 dark:text-slate-100">{days.length} days</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Activities</span>
                                <span className="font-medium text-slate-800 dark:text-slate-100">{totalActivities}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Estimated Cost</span>
                                <span className="font-display font-bold text-[#FF6B4A]">${totalCost.toLocaleString()}</span>
                            </div>
                            <div className="pt-3 border-t border-slate-100 dark:border-[#1A2D45]">
                                <Button variant="primary" fullWidth>Book This Itinerary</Button>
                            </div>
                        </div>
                    </Card>

                    <Card>
                        <CardHeader><CardTitle>Activity Types</CardTitle></CardHeader>
                        <div className="space-y-2">
                            {activityTypes.map(t => (
                                <div key={t.type} className="flex items-center gap-2 text-sm">
                                    <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm ${t.color}`}>{t.icon}</span>
                                    <span className="text-slate-600 dark:text-slate-400 capitalize">{t.type}</span>
                                    <button className="ml-auto text-xs text-[#1B9C85] hover:underline">Add</button>
                                </div>
                            ))}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
