import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Plane, Hotel, Package, Activity, Star, MapPin, DollarSign, Plus } from 'lucide-react';
import { products } from '../../data/mockData';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Badge from '../../components/ui/Badge';
import Card, { CardHeader, CardTitle } from '../../components/ui/Card';

const searchTabs = [
    { id: 'packages', label: 'Packages', icon: <Package size={16} /> },
    { id: 'flights', label: 'Flights', icon: <Plane size={16} /> },
    { id: 'hotels', label: 'Hotels', icon: <Hotel size={16} /> },
    { id: 'activities', label: 'Activities', icon: <Activity size={16} /> },
];

export default function BookingEngine() {
    const [activeTab, setActiveTab] = useState('packages');
    const [destination, setDestination] = useState('');
    const [searching, setSearching] = useState(false);
    const [results, setResults] = useState(products);
    const [basket, setBasket] = useState<typeof products>([]);

    const handleSearch = async () => {
        setSearching(true);
        await new Promise(r => setTimeout(r, 800));
        setResults(destination ? products.filter(p => p.destination.toLowerCase().includes(destination.toLowerCase())) : products);
        setSearching(false);
    };

    const addToBasket = (product: (typeof products)[0]) => {
        setBasket(prev => prev.find(p => p.id === product.id) ? prev : [...prev, product]);
    };

    const totalBasket = basket.reduce((s, p) => s + p.price, 0);

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-display font-bold text-3xl text-slate-800 dark:text-slate-100">Booking Engine</h1>
                    <p className="text-slate-500 text-sm mt-1">Search inventory from 20+ suppliers in real-time</p>
                </div>
                {basket.length > 0 && (
                    <Button variant="primary" icon={<DollarSign size={16} />}>
                        Create Quote ({basket.length} items · ${totalBasket.toLocaleString()})
                    </Button>
                )}
            </div>

            {/* Search Form */}
            <div className="bg-white dark:bg-[#0D1B2E] rounded-2xl border border-slate-100 dark:border-[#1A2D45] p-5 mb-6 shadow-sm">
                {/* Tab Switcher */}
                <div className="flex gap-2 mb-5 overflow-x-auto no-scrollbar">
                    {searchTabs.map(tab => (
                        <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${activeTab === tab.id ? 'bg-[#1B9C85] text-white' : 'bg-slate-100 dark:bg-[#1A2D45] text-slate-600 dark:text-slate-400'}`}>
                            {tab.icon} {tab.label}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="md:col-span-2">
                        <Input label="Destination" placeholder="e.g. Bali, Tokyo, Maldives..." value={destination} onChange={e => setDestination(e.target.value)} icon={<MapPin size={16} />} />
                    </div>
                    <Input label="Travel Dates" type="date" defaultValue="2026-06-01" />
                    <Input label="Travelers" type="number" defaultValue="2" />
                </div>
                <div className="mt-4 flex gap-3">
                    <Button variant="teal" loading={searching} onClick={handleSearch} icon={<Search size={16} />}>
                        {searching ? 'Searching suppliers...' : 'Search All Suppliers'}
                    </Button>
                    <Button variant="ghost" icon={<Filter size={16} />}>Advanced Filters</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Results */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-500 font-medium">{results.length} results found</p>
                        <select className="text-xs border border-slate-200 dark:border-[#1A2D45] rounded-lg px-2 py-1.5 bg-white dark:bg-[#0D1B2E] text-slate-600 dark:text-slate-400">
                            <option>Sort by: Best Match</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                            <option>Rating</option>
                        </select>
                    </div>
                    {results.map((product, i) => {
                        const isInBasket = basket.some(b => b.id === product.id);
                        const margin = Math.round(product.price * 0.12);
                        return (
                            <motion.div key={product.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                                className="bg-white dark:bg-[#0D1B2E] rounded-2xl border border-slate-100 dark:border-[#1A2D45] overflow-hidden shadow-sm hover:shadow-md transition-shadow flex">
                                <div className="w-36 flex-shrink-0 overflow-hidden">
                                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 p-4 flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-xs text-slate-500 flex items-center gap-1"><MapPin size={11} /> {product.destination}</span>
                                            <div className="flex items-center gap-0.5 ml-auto">
                                                <Star size={12} className="text-[#FFB800] fill-[#FFB800]" />
                                                <span className="text-xs font-medium">{product.rating}</span>
                                            </div>
                                        </div>
                                        <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-sm mb-1">{product.name}</h3>
                                        <p className="text-xs text-slate-500 line-clamp-2">{product.description}</p>
                                    </div>
                                    <div className="flex items-center justify-between mt-3">
                                        <div className="flex items-center gap-3">
                                            <div>
                                                <span className="text-xs text-slate-400">Cost: </span>
                                                <span className="font-bold text-slate-800 dark:text-slate-100">${product.price.toLocaleString()}</span>
                                            </div>
                                            <div className="px-2 py-0.5 bg-[#1B9C85]/10 rounded-lg">
                                                <span className="text-xs text-[#1B9C85] font-medium">+${margin} margin</span>
                                            </div>
                                        </div>
                                        <Button variant={isInBasket ? 'ghost' : 'teal'} size="xs"
                                            onClick={() => addToBasket(product)} disabled={isInBasket}
                                            icon={isInBasket ? undefined : <Plus size={13} />}>
                                            {isInBasket ? '✓ Added' : 'Add to Quote'}
                                        </Button>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Quote Basket Sidebar */}
                <Card>
                    <CardHeader>
                        <CardTitle>Quote Basket</CardTitle>
                        <Badge variant={basket.length > 0 ? 'confirmed' : 'default'}>{basket.length} items</Badge>
                    </CardHeader>
                    {basket.length === 0 ? (
                        <div className="text-center py-8 text-slate-400 text-sm">
                            <Package size={32} className="mx-auto mb-2 opacity-30" />
                            Add items from search results
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {basket.map(item => (
                                <div key={item.id} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-[#1A2D45]">
                                    <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0">
                                        <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs font-medium text-slate-800 dark:text-slate-100 truncate">{item.name}</p>
                                        <p className="text-xs text-slate-500">${item.price.toLocaleString()}</p>
                                    </div>
                                    <button onClick={() => setBasket(b => b.filter(i => i.id !== item.id))} className="text-red-400 hover:text-red-600 text-xs">✕</button>
                                </div>
                            ))}
                            <div className="pt-3 border-t border-slate-100 dark:border-[#1A2D45]">
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-slate-500">Subtotal</span>
                                    <span className="font-bold">${totalBasket.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm mb-3">
                                    <span className="text-slate-500">Estimated Margin</span>
                                    <span className="font-bold text-[#1B9C85]">${Math.round(totalBasket * 0.12).toLocaleString()}</span>
                                </div>
                                <Button variant="teal" fullWidth>Generate Quotation</Button>
                            </div>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
}
