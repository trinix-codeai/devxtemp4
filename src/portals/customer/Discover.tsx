import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MapPin, Calendar, Users, Sparkles, Heart, Star, ArrowRight } from 'lucide-react';
import { trendingDestinations, products } from '../../data/mockData';
import Button from '../../components/ui/Button';

const heroImages = [
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80',
    'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1600&q=80',
    'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1600&q=80',
];

export default function DiscoverPage() {
    const navigate = useNavigate();
    const [search, setSearch] = useState('');
    const [wishlist, setWishlist] = useState<Set<string>>(new Set());
    const [activeTab, setActiveTab] = useState<'all' | 'beach' | 'adventure' | 'romantic' | 'luxury'>('all');

    const tabs = ['all', 'beach', 'adventure', 'romantic', 'luxury'] as const;

    const filteredProducts = products.filter(p =>
        activeTab === 'all' || p.tags.includes(activeTab)
    ).filter(p =>
        !search || p.destination.toLowerCase().includes(search.toLowerCase()) || p.name.toLowerCase().includes(search.toLowerCase())
    );

    const toggleWishlist = (id: string) => {
        setWishlist(prev => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });
    };

    return (
        <div className="min-h-screen">
            {/* Hero */}
            <div className="relative h-[480px] overflow-hidden">
                <img
                    src={heroImages[0]}
                    alt="Travel destination"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0A2647]/60 via-[#0A2647]/40 to-transparent" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                        <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-4 py-2 text-white text-sm font-medium mb-5">
                            <Sparkles size={14} className="text-[#FFB800]" /> AI-Powered Travel Discovery
                        </div>
                        <h1 className="font-display font-black text-4xl md:text-6xl text-white mb-3 leading-tight">
                            Where will you go<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFB800] to-[#FF6B4A]">next?</span>
                        </h1>
                        <p className="text-white/70 text-lg mb-8 max-w-md mx-auto">Search 5,000+ packages, flights, hotels and experiences across 200 countries.</p>
                    </motion.div>

                    {/* Search Bar */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                        className="w-full max-w-3xl bg-white dark:bg-[#0D1B2E] rounded-2xl p-3 shadow-2xl flex flex-col md:flex-row gap-3">
                        <div className="flex-1 flex items-center gap-2 px-3">
                            <Search size={18} className="text-slate-400 flex-shrink-0" />
                            <input
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                placeholder='Try "Romantic Paris" or "Family Bali under $5000"...'
                                className="flex-1 text-sm outline-none bg-transparent text-slate-800 dark:text-slate-100 placeholder:text-slate-400"
                            />
                        </div>
                        <div className="flex items-center gap-2 border-l border-slate-100 dark:border-[#1A2D45] pl-3">
                            <Calendar size={16} className="text-slate-400" />
                            <span className="text-sm text-slate-500">Any dates</span>
                        </div>
                        <div className="flex items-center gap-2 border-l border-slate-100 dark:border-[#1A2D45] pl-3">
                            <Users size={16} className="text-slate-400" />
                            <span className="text-sm text-slate-500">2 guests</span>
                        </div>
                        <Button variant="primary" size="md" icon={<Search size={16} />}>
                            Search
                        </Button>
                    </motion.div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-10">
                {/* Trending Destinations */}
                <div className="mb-12">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="font-display font-bold text-2xl text-slate-800 dark:text-slate-100">Trending Destinations</h2>
                            <p className="text-slate-500 text-sm mt-1">Handpicked by our travel experts this season</p>
                        </div>
                        <button className="text-[#1B9C85] text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">
                            View all <ArrowRight size={16} />
                        </button>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {trendingDestinations.map((dest, i) => (
                            <motion.div
                                key={dest.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.07 }}
                                whileHover={{ y: -4 }}
                                className="relative rounded-2xl overflow-hidden cursor-pointer aspect-[4/3] group"
                                onClick={() => navigate('/customer/trips')}
                            >
                                <img src={dest.image} alt={dest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                                <div className="absolute bottom-0 left-0 right-0 p-4">
                                    <div className="flex items-center gap-1 mb-1">
                                        <MapPin size={12} className="text-white/80" />
                                        <span className="text-white/80 text-xs">{dest.country}</span>
                                    </div>
                                    <div className="font-display font-bold text-white text-lg leading-tight">{dest.name}</div>
                                    <div className="text-white/70 text-xs">From ${dest.startingFrom.toLocaleString()}</div>
                                </div>
                                <div className="absolute top-3 right-3 bg-black/30 backdrop-blur rounded-full px-2 py-1">
                                    <span className="text-white text-xs font-medium">{dest.type}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Packages Section */}
                <div>
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="font-display font-bold text-2xl text-slate-800 dark:text-slate-100">Featured Packages</h2>
                            <p className="text-slate-500 text-sm mt-1">Curated experiences for every type of traveler</p>
                        </div>
                    </div>

                    {/* Category Tabs */}
                    <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar">
                        {tabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-4 py-2 rounded-full text-sm font-medium capitalize whitespace-nowrap transition-all ${activeTab === tab
                                    ? 'bg-[#0A2647] text-white'
                                    : 'bg-slate-100 dark:bg-[#1A2D45] text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                                    }`}
                            >
                                {tab === 'all' ? 'All Packages' : tab}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                        {filteredProducts.map((product, i) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.06 }}
                                whileHover={{ y: -4 }}
                                className="bg-white dark:bg-[#0D1B2E] rounded-2xl border border-slate-100 dark:border-[#1A2D45] overflow-hidden shadow-sm group cursor-pointer"
                                onClick={() => navigate('/customer/trips')}
                            >
                                <div className="relative aspect-video overflow-hidden">
                                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    <button
                                        onClick={e => { e.stopPropagation(); toggleWishlist(product.id); }}
                                        className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                                    >
                                        <Heart size={15} className={wishlist.has(product.id) ? 'text-red-500 fill-red-500' : 'text-slate-400'} />
                                    </button>
                                    <div className="absolute bottom-3 left-3 bg-black/40 backdrop-blur rounded-full px-3 py-1">
                                        <span className="text-white text-xs font-medium">{product.duration}</span>
                                    </div>
                                </div>
                                <div className="p-4">
                                    <div className="flex items-center gap-1 mb-1">
                                        <MapPin size={12} className="text-slate-400" />
                                        <span className="text-xs text-slate-500">{product.destination}</span>
                                        <div className="flex items-center gap-0.5 ml-auto">
                                            <Star size={12} className="text-[#FFB800] fill-[#FFB800]" />
                                            <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{product.rating}</span>
                                            <span className="text-xs text-slate-400">({product.reviewCount})</span>
                                        </div>
                                    </div>
                                    <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-sm mb-3 line-clamp-2">{product.name}</h3>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <span className="text-xs text-slate-500">From </span>
                                            <span className="font-display font-bold text-lg text-[#FF6B4A]">${product.price.toLocaleString()}</span>
                                            <span className="text-xs text-slate-400"> /person</span>
                                        </div>
                                        <Button variant="primary" size="xs">Book</Button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
