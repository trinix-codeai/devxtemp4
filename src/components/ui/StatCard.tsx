import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { clsx } from 'clsx';

interface StatCardProps {
    label: string;
    value: string | number;
    change?: number;
    prefix?: string;
    suffix?: string;
    icon?: React.ReactNode;
    iconColor?: string;
    delay?: number;
}

export default function StatCard({ label, value, change, prefix = '', suffix = '', icon, iconColor = 'bg-[#1B9C85]/10 text-[#1B9C85]', delay = 0 }: StatCardProps) {
    const isPositive = (change ?? 0) >= 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, type: 'spring', stiffness: 300, damping: 25 }}
            whileHover={{ y: -2 }}
            className="bg-white dark:bg-[#0D1B2E] rounded-2xl border border-slate-100 dark:border-[#1A2D45] p-5 shadow-sm"
        >
            <div className="flex items-start justify-between mb-4">
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</span>
                {icon && <div className={clsx('w-9 h-9 rounded-xl flex items-center justify-center', iconColor)}>{icon}</div>}
            </div>
            <div className="flex items-end justify-between">
                <div>
                    <div className="text-2xl font-display font-bold text-slate-800 dark:text-slate-100">
                        {prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}
                    </div>
                    {change !== undefined && (
                        <div className={clsx('flex items-center gap-1 mt-1 text-xs font-medium', isPositive ? 'text-emerald-600' : 'text-red-500')}>
                            {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                            {isPositive ? '+' : ''}{change}% vs last month
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
