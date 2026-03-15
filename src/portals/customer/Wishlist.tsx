import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Star, Trash2, Bell, ArrowRight } from 'lucide-react';
import { products } from '../../data/mockData';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';

const collections = [
    { id: 'col1', name: 'Honeymoon Ideas', icon: '💍', count: 4, color: 'from-[#FF6B4A] to-[#FFB800]' },
    { id: 'col2', name: 'Family Summer 2026', icon: '👨‍👩‍👧‍👦', count: 3, color: 'from-[#1B9C85] to-[#0A2647]' },
    { id: 'col3', name: 'Adventure List', icon: '🏔️', count: 5, color: 'from-[#0A2647] to-[#1B9C85]' },
];

export default function Wishlist() {
    const [savedItems, setSavedItems] = useState(new Set(products.slice(0, 5).map(p => p.id)));
    const [activeCollection, setActiveCollection] = useState('all');

    const saved = products.filter(p => savedItems.has(p.id));

    const removeSaved = (id: string) => {
        setSavedItems(prev => { const n = new Set(prev); n.delete(id); return n; });
    };

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-display font-bold text-3xl text-slate-800 dark:text-slate-100">My Wishlist</h1>
                    <p className="text-slate-500 mt-1">{saved.length} saved experiences</p>
                </div>
                <Button variant="primary" icon={<Bell size={16} />}>Set Price Alerts</Button>
            </div>

            {/* Collections */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                <motion.div
                    whileHover={{ y: -2 }}
                    onClick={() => setActiveCollection('all')}
                    className={`rounded-2xl border p-5 cursor-pointer transition-all ${activeCollection === 'all' ? 'border-[#FF6B4A] ring-1 ring-[#FF6B4A]/30' : 'border-slate-100 dark:border-[#1A2D45] bg-white dark:bg-[#0D1B2E]'}`}
                >
                    <div className="text-2xl mb-2">❤️</div>
                    <div className="font-semibold text-slate-800 dark:text-slate-100">All Saved</div>
                    <div className="text-sm text-slate-500">{saved.length} items</div>
                </motion.div>
                {collections.map(col => (
                    <motion.div key={col.id} whileHover={{ y: -2 }}
                        onClick={() => setActiveCollection(col.id)}
                        className={`rounded-2xl border p-5 cursor-pointer transition-all ${activeCollection === col.id ? 'border-[#FF6B4A] ring-1 ring-[#FF6B4A]/30' : 'border-slate-100 dark:border-[#1A2D45] bg-white dark:bg-[#0D1B2E]'}`}>
                        <div className="text-2xl mb-2">{col.icon}</div>
                        <div className="font-semibold text-slate-800 dark:text-slate-100">{col.name}</div>
                        <div className="text-sm text-slate-500">{col.count} items</div>
                    </motion.div>
                ))}
            </div>

            {/* Saved Items Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {saved.map((product, i) => (
                    <motion.div key={product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                        className="bg-white dark:bg-[#0D1B2E] rounded-2xl border border-slate-100 dark:border-[#1A2D45] overflow-hidden shadow-sm group">
                        <div className="relative aspect-video overflow-hidden">
                            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            <button onClick={() => removeSaved(product.id)}
                                className="absolute top-3 right-3 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <Trash2 size={14} />
                            </button>
                            <div className="absolute bottom-3 left-3">
                                <Badge variant="confirmed">Price Drop Alert On</Badge>
                            </div>
                        </div>
                        <div className="p-4">
                            <div className="flex items-center gap-1 mb-1">
                                <MapPin size={12} className="text-slate-400" />
                                <span className="text-xs text-slate-500">{product.destination}</span>
                                <div className="flex items-center gap-0.5 ml-auto">
                                    <Star size={12} className="text-[#FFB800] fill-[#FFB800]" />
                                    <span className="text-xs font-medium">{product.rating}</span>
                                </div>
                            </div>
                            <h3 className="font-semibold text-sm text-slate-800 dark:text-slate-100 mb-3 line-clamp-2">{product.name}</h3>
                            <div className="flex items-center justify-between">
                                <span className="font-display font-bold text-[#FF6B4A] text-lg">${product.price.toLocaleString()}</span>
                                <Button variant="primary" size="xs" iconRight={<ArrowRight size={12} />}>Book</Button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
