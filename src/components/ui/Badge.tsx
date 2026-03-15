import { clsx } from 'clsx';

type BadgeVariant = 'confirmed' | 'pending' | 'cancelled' | 'completed' | 'on-hold' | 'paid' | 'partial' | 'unpaid' | 'refunded' | 'approved' | 'draft' | 'sent' | 'viewed' | 'active' | 'inactive' | 'vip' | 'gold' | 'silver' | 'bronze' | 'platinum' | 'default';

const variantStyles: Record<string, string> = {
    confirmed: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    completed: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
    'on-hold': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    paid: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    partial: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
    unpaid: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    refunded: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    approved: 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400',
    draft: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
    sent: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    viewed: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
    active: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    inactive: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
    vip: 'bg-gradient-to-r from-[#FFB800] to-[#FF6B4A] text-white',
    gold: 'bg-gradient-to-r from-[#FFB800] to-[#FF8C00] text-white',
    silver: 'bg-gradient-to-r from-slate-400 to-slate-500 text-white',
    bronze: 'bg-gradient-to-r from-orange-400 to-orange-600 text-white',
    platinum: 'bg-gradient-to-r from-slate-600 to-slate-800 text-white',
    default: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
};

interface BadgeProps {
    children: React.ReactNode;
    variant?: BadgeVariant;
    size?: 'sm' | 'md';
    dot?: boolean;
    className?: string;
}

export default function Badge({ children, variant = 'default', size = 'sm', dot, className }: BadgeProps) {
    return (
        <span className={clsx(
            'inline-flex items-center gap-1.5 font-medium rounded-full capitalize',
            size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm',
            variantStyles[variant] ?? variantStyles.default,
            className,
        )}>
            {dot && <span className="w-1.5 h-1.5 rounded-full bg-current" />}
            {children}
        </span>
    );
}
