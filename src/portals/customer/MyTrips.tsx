import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Clock, Plus, Plane, Hotel, Coffee, Car } from 'lucide-react';
import { bookings } from '../../data/mockData';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import type { BookingStatus } from '../../types';

const tabs = ['upcoming', 'completed', 'cancelled'] as const;

export default function MyTrips() {
    const [activeTab, setActiveTab] = useState<typeof tabs[number]>('upcoming');

    const filtered = bookings.filter(b => {
        if (activeTab === 'upcoming') return b.status === 'confirmed' || b.status === 'pending';
        if (activeTab === 'completed') return b.status === 'completed';
        return b.status === 'cancelled';
    }).slice(0, 4);

    const getDaysUntil = (date: string) => {
        const diff = new Date(date).getTime() - Date.now();
        const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
        return days > 0 ? days : null;
    };

    return (
        <div className="p-6 max-w-5xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-display font-bold text-3xl text-slate-800 dark:text-slate-100">My Trips</h1>
                    <p className="text-slate-500 mt-1">Track all your journeys in one place</p>
                </div>
                <Button variant="primary" icon={<Plus size={16} />}>Plan a Trip</Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                    { label: 'Total Trips', value: '12', icon: <Plane size={18} />, color: 'text-[#FF6B4A] bg-[#FF6B4A]/10' },
                    { label: 'Countries', value: '18', icon: <MapPin size={18} />, color: 'text-[#1B9C85] bg-[#1B9C85]/10' },
                    { label: 'Nights Away', value: '94', icon: <Hotel size={18} />, color: 'text-[#0A2647] bg-[#0A2647]/10' },
                    { label: 'Loyalty Points', value: '12,400', icon: <Coffee size={18} />, color: 'text-[#FFB800] bg-[#FFB800]/10' },
                ].map((s, i) => (
                    <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                        className="bg-white dark:bg-[#0D1B2E] rounded-2xl border border-slate-100 dark:border-[#1A2D45] p-5 shadow-sm">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${s.color}`}>{s.icon}</div>
                        <div className="font-display font-bold text-2xl text-slate-800 dark:text-slate-100">{s.value}</div>
                        <div className="text-xs text-slate-500 mt-1">{s.label}</div>
                    </motion.div>
                ))}
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-6">
                {tabs.map(tab => (
                    <button key={tab} onClick={() => setActiveTab(tab)}
                        className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all ${activeTab === tab ? 'bg-[#0A2647] text-white' : 'bg-slate-100 dark:bg-[#1A2D45] text-slate-600 dark:text-slate-400 hover:bg-slate-200'}`}>
                        {tab}
                    </button>
                ))}
            </div>

            {/* Trip Cards */}
            <div className="space-y-4">
                {filtered.length === 0
                    ? <div className="text-center py-12 text-slate-400">No {activeTab} trips found</div>
                    : filtered.map((booking, i) => {
                        const daysUntil = getDaysUntil(booking.departureDate);
                        return (
                            <motion.div key={booking.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                                className="bg-white dark:bg-[#0D1B2E] rounded-2xl border border-slate-100 dark:border-[#1A2D45] p-5 shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex items-start justify-between flex-wrap gap-4">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#FF6B4A] to-[#FFB800] flex items-center justify-center flex-shrink-0">
                                            <Plane size={22} className="text-white" />
                                        </div>
                                        <div>
                                            <h3 className="font-display font-semibold text-slate-800 dark:text-slate-100">{booking.product}</h3>
                                            <div className="flex items-center gap-2 mt-1 text-sm text-slate-500">
                                                <MapPin size={13} />
                                                <span>{booking.origin} → {booking.destination}</span>
                                            </div>
                                            <div className="flex items-center gap-2 mt-1 text-sm text-slate-500">
                                                <Calendar size={13} />
                                                <span>{new Date(booking.departureDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} – {new Date(booking.returnDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end gap-2">
                                        <Badge variant={booking.status as BookingStatus}>{booking.status}</Badge>
                                        {daysUntil && (
                                            <div className="flex items-center gap-1 text-xs font-medium text-[#1B9C85]">
                                                <Clock size={12} />
                                                <span>{daysUntil} days away</span>
                                            </div>
                                        )}
                                        <div className="font-display font-bold text-slate-800 dark:text-slate-100">
                                            {booking.currency} {booking.totalAmount.toLocaleString()}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-2 mt-4 pt-4 border-t border-slate-100 dark:border-[#1A2D45]">
                                    <Button variant="ghost" size="sm" icon={<Car size={14} />}>View Itinerary</Button>
                                    <Button variant="ghost" size="sm">Download Voucher</Button>
                                    {booking.status === 'confirmed' && <Button variant="outline" size="sm">Message Agent</Button>}
                                </div>
                            </motion.div>
                        );
                    })}
            </div>
        </div>
    );
}
