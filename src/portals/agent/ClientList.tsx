import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Plus, Mail, Phone, ChevronRight } from 'lucide-react';
import { customers } from '../../data/mockData';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const tagColors: Record<string, string> = {
    VIP: 'bg-gradient-to-r from-[#FFB800] to-[#FF6B4A] text-white',
    corporate: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    honeymoon: 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
    family: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    luxury: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    adventure: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    solo: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
    'frequent-traveler': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
    'budget-conscious': 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
};

export default function ClientList() {
    const [search, setSearch] = useState('');
    const [filterTag, setFilterTag] = useState('all');
    const navigate = useNavigate();

    const allTags = ['all', 'VIP', 'corporate', 'honeymoon', 'family', 'luxury', 'adventure'];

    const filtered = customers.filter(c => {
        const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase());
        const matchTag = filterTag === 'all' || c.tags.includes(filterTag);
        return matchSearch && matchTag;
    });

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-display font-bold text-3xl text-slate-800 dark:text-slate-100">Client Management</h1>
                    <p className="text-slate-500 text-sm mt-1">{customers.length} total clients · {customers.filter(c => c.tags.includes('VIP')).length} VIP</p>
                </div>
                <Button variant="teal" icon={<Plus size={16} />}>Add Client</Button>
            </div>

            {/* Filters */}
            <div className="flex gap-4 mb-6 flex-wrap">
                <div className="flex-1 min-w-0 max-w-xs">
                    <Input placeholder="Search clients..." value={search} onChange={e => setSearch(e.target.value)} icon={<Search size={16} />} />
                </div>
                <div className="flex gap-2 overflow-x-auto no-scrollbar">
                    {allTags.map(tag => (
                        <button key={tag} onClick={() => setFilterTag(tag)}
                            className={`px-3 py-2 rounded-xl text-xs font-medium capitalize whitespace-nowrap transition-all ${filterTag === tag ? 'bg-[#1B9C85] text-white' : 'bg-slate-100 dark:bg-[#1A2D45] text-slate-600 dark:text-slate-400 hover:bg-slate-200'}`}>
                            {tag === 'all' ? 'All Clients' : tag}
                        </button>
                    ))}
                </div>
            </div>

            {/* Client Table */}
            <div className="bg-white dark:bg-[#0D1B2E] rounded-2xl border border-slate-100 dark:border-[#1A2D45] overflow-hidden shadow-sm">
                <table className="w-full">
                    <thead>
                        <tr className="text-left border-b border-slate-100 dark:border-[#1A2D45]">
                            {['Client', 'Contact', 'Loyalty', 'Bookings', 'Total Spent', 'Tags', ''].map(h => (
                                <th key={h} className="px-5 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider">{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((client, i) => (
                            <motion.tr key={client.id} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: i * 0.05 } }}
                                onClick={() => navigate(`/agent/clients/${client.id}`)}
                                className="border-b border-slate-50 dark:border-[#1A2D45]/50 hover:bg-slate-50 dark:hover:bg-[#1A2D45]/30 cursor-pointer transition-colors last:border-0">
                                <td className="px-5 py-4">
                                    <div className="flex items-center gap-3">
                                        <img src={client.avatar} className="w-9 h-9 rounded-full" alt={client.name} />
                                        <div>
                                            <div className="font-medium text-sm text-slate-800 dark:text-slate-100">{client.name}</div>
                                            <div className="text-xs text-slate-500">{client.nationality}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-5 py-4">
                                    <div className="flex flex-col gap-1 text-xs text-slate-500">
                                        <div className="flex items-center gap-1.5"><Mail size={11} /> {client.email}</div>
                                        <div className="flex items-center gap-1.5"><Phone size={11} /> {client.phone}</div>
                                    </div>
                                </td>
                                <td className="px-5 py-4">
                                    <Badge variant={client.loyaltyTier} size="sm">{client.loyaltyTier}</Badge>
                                    <div className="text-xs text-slate-400 mt-1">{client.loyaltyPoints.toLocaleString()} pts</div>
                                </td>
                                <td className="px-5 py-4 text-sm font-medium text-slate-800 dark:text-slate-100">{client.totalBookings}</td>
                                <td className="px-5 py-4 text-sm font-bold text-slate-800 dark:text-slate-100">${client.totalSpent.toLocaleString()}</td>
                                <td className="px-5 py-4">
                                    <div className="flex gap-1 flex-wrap max-w-[160px]">
                                        {client.tags.slice(0, 2).map(tag => (
                                            <span key={tag} className={`text-xs px-2 py-0.5 rounded-full font-medium ${tagColors[tag] || 'bg-slate-100 text-slate-600'}`}>{tag}</span>
                                        ))}
                                    </div>
                                </td>
                                <td className="px-5 py-4">
                                    <ChevronRight size={16} className="text-slate-300" />
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
