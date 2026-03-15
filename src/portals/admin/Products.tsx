import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Filter, Star, Edit3, Globe } from 'lucide-react';
import { products } from '../../data/mockData';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';

export default function Products() {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredProducts = products.filter(p =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.destination.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-display font-bold text-3xl text-slate-800 dark:text-slate-100">Product Inventory</h1>
                    <p className="text-slate-500 text-sm mt-1">Manage packages, tours, and standardized offerings</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" icon={<Globe size={16} />}>Channel Manager</Button>
                    <Button variant="primary" icon={<Plus size={16} />}>Create Product</Button>
                </div>
            </div>

            <Card className="mb-6">
                <div className="p-2 flex gap-2">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="Search products by name or destination..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-[#1A2D45]/50 border-none rounded-lg text-sm focus:ring-2 focus:ring-[#0A2647] outline-none text-slate-800 dark:text-slate-100"
                        />
                    </div>
                    <Button variant="outline" icon={<Filter size={16} />}>Filters</Button>
                </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product, i) => (
                    <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                    >
                        <Card className="h-full overflow-hidden flex flex-col group">
                            <div className="h-48 relative overflow-hidden">
                                <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute top-3 right-3">
                                    <Badge variant="completed">Active</Badge>
                                </div>
                                <div className="absolute bottom-3 left-3 flex gap-1">
                                    <span className="bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-md font-medium">
                                        {product.days} Days
                                    </span>
                                    <span className="bg-white/90 text-slate-800 text-xs px-2 py-1 rounded-md font-bold flex items-center gap-1">
                                        <Star size={10} className="text-amber-500 fill-amber-500" /> {product.rating}
                                    </span>
                                </div>
                            </div>
                            <div className="p-4 flex flex-col flex-1">
                                <div className="flex items-start justify-between mb-2">
                                    <div>
                                        <div className="text-xs text-[#FF6B4A] font-medium uppercase tracking-wider mb-1 mt-1">{product.destination}</div>
                                        <h3 className="font-bold text-lg leading-tight text-slate-800 dark:text-slate-100 line-clamp-2 min-h-[40px]">{product.title}</h3>
                                    </div>
                                </div>

                                <p className="text-sm text-slate-500 line-clamp-2 mb-4 flex-1">{product.description}</p>

                                <div className="flex flex-wrap gap-1 mb-4">
                                    {product.includes.slice(0, 3).map((inc, index) => (
                                        <span key={index} className="text-xs bg-slate-100 dark:bg-[#1A2D45] text-slate-600 dark:text-slate-400 px-2 py-1 rounded-md flex items-center gap-1">
                                            {inc.toLowerCase().includes('flight') && '✈️'}
                                            {inc.toLowerCase().includes('hotel') && '🏨'}
                                            {inc.toLowerCase().includes('transfer') && '🚗'}
                                            {inc.toLowerCase().includes('meal') && '🍽️'}
                                            {!inc.match(/flight|hotel|transfer|meal/i) && '✓'}
                                            {inc}
                                        </span>
                                    ))}
                                    {product.includes.length > 3 && (
                                        <span className="text-xs bg-slate-100 dark:bg-[#1A2D45] text-slate-600 dark:text-slate-400 px-2 py-1 rounded-md">+{product.includes.length - 3}</span>
                                    )}
                                </div>

                                <div className="flex items-end justify-between pt-4 border-t border-slate-100 dark:border-[#1A2D45] mb-4">
                                    <div>
                                        <div className="text-xs text-slate-500">Base Price</div>
                                        <div className="font-display font-bold text-xl text-slate-800 dark:text-slate-100">${product.price.toLocaleString()}</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xs text-slate-500">Commission</div>
                                        <div className="font-semibold text-[#1B9C85]">12%</div>
                                    </div>
                                </div>

                                <div className="flex gap-2">
                                    <Button variant="secondary" className="flex-1 text-slate-600">View Details</Button>
                                    <Button variant="ghost" className="px-3" icon={<Edit3 size={16} />} />
                                </div>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
