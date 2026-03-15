import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Plane, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { useAuthStore } from '../../stores/authStore';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

export default function CustomerLogin() {
    const [email, setEmail] = useState('customer@demo.com');
    const [password, setPassword] = useState('demo123');
    const [showPw, setShowPw] = useState(false);
    const [loading, setLoading] = useState(false);
    const { login } = useAuthStore();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        await new Promise(r => setTimeout(r, 800));
        const ok = login({ email, password, portal: 'customer' });
        setLoading(false);
        if (ok) { toast.success('Welcome back!'); navigate('/customer/discover'); }
        else toast.error('Invalid credentials. Try customer@demo.com / demo123');
    };

    return (
        <div className="min-h-screen flex">
            {/* Left Panel */}
            <div className="hidden lg:flex flex-1 relative animated-gradient-warm items-center justify-center p-12 overflow-hidden">
                <div className="relative z-10 text-center">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur rounded-3xl flex items-center justify-center mx-auto mb-6">
                        <Plane size={40} className="text-white" />
                    </div>
                    <h2 className="font-display font-black text-4xl text-white mb-4">Plan Your<br />Dream Journey</h2>
                    <p className="text-white/70 text-lg max-w-xs mx-auto">Discover thousands of destinations, build custom itineraries, and book with confidence.</p>
                    <div className="mt-12 grid grid-cols-2 gap-4 max-w-sm mx-auto">
                        {[
                            { label: 'Destinations', value: '200+' },
                            { label: 'Happy Travelers', value: '10K+' },
                            { label: 'Packages', value: '5,000+' },
                            { label: 'Satisfaction', value: '98%' },
                        ].map(s => (
                            <div key={s.label} className="bg-white/15 backdrop-blur rounded-2xl p-4 text-center">
                                <div className="font-display font-bold text-2xl text-white">{s.value}</div>
                                <div className="text-white/60 text-xs mt-1">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
                {/* Decorative circles */}
                <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full" />
                <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/5 rounded-full" />
            </div>

            {/* Right Panel */}
            <div className="flex-1 lg:max-w-md flex items-center justify-center p-8 bg-white dark:bg-[#060E1A]">
                <div className="w-full max-w-sm">
                    <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 text-sm mb-8 transition-colors">
                        <ArrowLeft size={16} /> Back to portals
                    </Link>

                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <h1 className="font-display font-bold text-3xl text-slate-800 dark:text-slate-100 mb-2">Welcome back</h1>
                        <p className="text-slate-500 mb-8">Sign in to your traveler account</p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <Input
                                label="Email address"
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                icon={<Mail size={16} />}
                                required
                            />
                            <Input
                                label="Password"
                                type={showPw ? 'text' : 'password'}
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                icon={<Lock size={16} />}
                                iconRight={
                                    <button type="button" onClick={() => setShowPw(!showPw)}>
                                        {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                }
                                required
                            />
                            <div className="pt-2">
                                <Button type="submit" variant="primary" fullWidth size="lg" loading={loading}>
                                    {loading ? 'Signing in...' : 'Sign In'}
                                </Button>
                            </div>
                        </form>

                        <div className="mt-6 p-4 bg-[#FF6B4A]/5 rounded-xl border border-[#FF6B4A]/15">
                            <p className="text-xs text-slate-500 font-medium mb-1">Demo Credentials</p>
                            <p className="text-xs text-slate-600 dark:text-slate-400">customer@demo.com / demo123</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
