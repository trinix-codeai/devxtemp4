import { motion } from 'framer-motion';
import { clsx } from 'clsx';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    hover?: boolean;
    glass?: boolean;
    onClick?: () => void;
    padding?: 'none' | 'sm' | 'md' | 'lg';
}

export default function Card({ children, className, hover = false, glass = false, onClick, padding = 'md' }: CardProps) {
    const paddings = { none: '', sm: 'p-3', md: 'p-5', lg: 'p-6' };

    return (
        <motion.div
            whileHover={hover ? { y: -3, boxShadow: '0 20px 40px rgba(0,0,0,0.12)' } : undefined}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            onClick={onClick}
            className={clsx(
                'rounded-2xl transition-colors duration-200',
                glass
                    ? 'bg-white/8 backdrop-blur-xl border border-white/12'
                    : 'bg-white dark:bg-[#0D1B2E] border border-slate-100 dark:border-[#1A2D45]',
                hover && 'cursor-pointer',
                paddings[padding],
                'shadow-sm',
                className,
            )}
        >
            {children}
        </motion.div>
    );
}

export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
    return <div className={clsx('flex items-center justify-between mb-4', className)}>{children}</div>;
}

export function CardTitle({ children, className }: { children: React.ReactNode; className?: string }) {
    return <h3 className={clsx('font-display font-semibold text-base text-slate-800 dark:text-slate-100', className)}>{children}</h3>;
}
