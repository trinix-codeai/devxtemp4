import { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, MapPin, Star, MoreVertical, Plus, Filter, Mail, ExternalLink } from 'lucide-react';
import { suppliers } from '../../data/mockData';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';

export default function Suppliers() {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredSuppliers = suppliers.filter(s =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-display font-bold text-3xl text-slate-800 dark:text-slate-100">Supplier Management</h1>
                    <p className="text-slate-500 text-sm mt-1">{suppliers.length} active partners across {new Set(suppliers.map(s => s.category)).size} categories</p>
                </div>
                <Button variant="primary" icon={<Plus size={16} />}>Add Supplier</Button>
            </div>

            <Card className="mb-6">
                <div className="p-2 flex gap-2">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="Search suppliers by name, category, or region..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-[#1A2D45]/50 border-none rounded-lg text-sm focus:ring-2 focus:ring-[#0A2647] outline-none text-slate-800 dark:text-slate-100"
                        />
                    </div>
                    <Button variant="outline" icon={<Filter size={16} />}>Filters</Button>
                </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredSuppliers.map((supplier, i) => (
                    <motion.div
                        key={supplier.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.05 }}
                    >
                        <Card className="h-full group hover:border-[#0A2647]/30 transition-all">
                            <div className="p-5">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-[#1A2D45] flex items-center justify-center border border-slate-100 dark:border-[#1A2D45]">
                                        <Building2 className="text-[#0A2647] dark:text-slate-300" size={24} />
                                    </div>
                                    <Badge variant={supplier.status === 'active' ? 'completed' : 'pending'}>
                                        {supplier.status}
                                    </Badge>
                                </div>
                                <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100 mb-1 group-hover:text-[#0A2647] transition-colors">{supplier.name}</h3>
                                <div className="flex items-center gap-1.5 text-sm text-slate-500 mb-4">
                                    <span className="capitalize">{supplier.category}</span>
                                    <span>•</span>
                                    <span className="flex items-center gap-1"><MapPin size={12} /> Global</span>
                                </div>

                                <div className="space-y-2 mb-4">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-slate-500">Commission</span>
                                        <span className="font-semibold text-[#1B9C85]">{supplier.commissionRate}%</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-slate-500">Rating</span>
                                        <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                                            <Star size={12} className="text-amber-400 fill-amber-400" /> {supplier.rating}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-slate-500">Contract End</span>
                                        <span className="font-medium text-slate-700 dark:text-slate-300">Dec 2026</span>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-slate-100 dark:border-[#1A2D45] flex items-center gap-2">
                                    <Button variant="ghost" size="xs" className="flex-1" icon={<Mail size={14} />}>Contact</Button>
                                    <Button variant="ghost" size="xs" className="flex-1" icon={<ExternalLink size={14} />}>Portal</Button>
                                    <button className="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors rounded-lg hover:bg-slate-50 dark:hover:bg-[#1A2D45]">
                                        <MoreVertical size={16} />
                                    </button>
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
// Needs extra import for Search
import { Search } from 'lucide-react';
