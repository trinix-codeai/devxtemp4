import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Users, Eye, EyeOff, ArrowLeft, TrendingUp, Award, Clock } from 'lucide-react';
import { toast } from 'sonner';
import { useAuthStore } from '../../stores/authStore';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

export default function AgentLogin() {
    const [email, setEmail] = useState('agent@demo.com');
    const [password, setPassword] = useState('demo123');
    const [showPw, setShowPw] = useState(false);
    const [loading, setLoading] = useState(false);
    const { login } = useAuthStore();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        await new Promise(r => setTimeout(r, 800));
        const ok = login({ email, password, portal: 'agent' });
        setLoading(false);
        if (ok) { toast.success('Welcome, Agent!'); navigate('/agent/dashboard'); }
        else toast.error('Invalid credentials. Try agent@demo.com / demo123');
    };

    return (
        <div className="min-h-screen flex">
            <div className="hidden lg:flex flex-1 relative bg-gradient-to-br from-[#1B9C85] to-[#0A2647] items-center justify-center p-12 overflow-hidden">
                <div className="relative z-10 text-white max-w-sm">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur rounded-3xl flex items-center justify-center mb-6">
                        <Users size={40} className="text-white" />
                    </div>
                    <h2 className="font-display font-black text-4xl mb-4">Your Professional<br />Command Center</h2>
                    <p className="text-white/70 text-lg mb-12">Manage clients, build itineraries, track commissions — all in one place.</p>
                    <div className="space-y-4">
                        {[
                            { icon: <TrendingUp size={18} />, label: 'Booking Engine', val: 'Multi-supplier search in &lt;500ms' },
                            { icon: <Award size={18} />, label: 'Commission Tracker', val: 'Real-time earnings visibility' },
                            { icon: <Clock size={18} />, label: 'AI Itinerary Builder', val: 'Generate trips in seconds' },
                        ].map(f => (
                            <div key={f.label} className="flex items-start gap-3 bg-white/10 rounded-xl p-4">
                                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">{f.icon}</div>
                                <div>
                                    <div className="font-semibold text-sm">{f.label}</div>
                                    <div className="text-white/60 text-xs" dangerouslySetInnerHTML={{ __html: f.val }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/5 rounded-full" />
                <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/5 rounded-full" />
            </div>

            <div className="flex-1 lg:max-w-md flex items-center justify-center p-8 bg-white dark:bg-[#060E1A]">
                <div className="w-full max-w-sm">
                    <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 text-sm mb-8 transition-colors">
                        <ArrowLeft size={16} /> Back to portals
                    </Link>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <h1 className="font-display font-bold text-3xl text-slate-800 dark:text-slate-100 mb-2">Agent Login</h1>
                        <p className="text-slate-500 mb-8">Access your professional workspace</p>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <Input label="Agent Email" type="email" value={email} onChange={e => setEmail(e.target.value)} icon={<Mail size={16} />} required />
                            <Input label="Password" type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} icon={<Lock size={16} />}
                                iconRight={<button type="button" onClick={() => setShowPw(!showPw)}>{showPw ? <EyeOff size={16} /> : <Eye size={16} />}</button>} required />
                            <div className="pt-2">
                                <Button type="submit" variant="teal" fullWidth size="lg" loading={loading}>
                                    {loading ? 'Signing in...' : 'Sign In to Agent Portal'}
                                </Button>
                            </div>
                        </form>
                        <div className="mt-6 p-4 bg-[#1B9C85]/5 rounded-xl border border-[#1B9C85]/15">
                            <p className="text-xs text-slate-500 font-medium mb-1">Demo Credentials</p>
                            <p className="text-xs text-slate-600 dark:text-slate-400">agent@demo.com / demo123</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
