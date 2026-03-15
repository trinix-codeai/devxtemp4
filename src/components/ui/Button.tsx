import { forwardRef, type ButtonHTMLAttributes, useRef } from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'teal' | 'outline';
type Size = 'xs' | 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: Variant;
    size?: Size;
    loading?: boolean;
    icon?: React.ReactNode;
    iconRight?: React.ReactNode;
    fullWidth?: boolean;
}

const variants: Record<Variant, string> = {
    primary: 'bg-[#FF6B4A] hover:bg-[#E55432] text-white shadow-lg shadow-[#FF6B4A]/25',
    secondary: 'bg-[#0A2647] hover:bg-[#0D3562] text-white',
    teal: 'bg-[#1B9C85] hover:bg-[#14776A] text-white shadow-lg shadow-[#1B9C85]/25',
    ghost: 'bg-transparent hover:bg-black/5 dark:hover:bg-white/8 text-current',
    danger: 'bg-red-500 hover:bg-red-600 text-white',
    outline: 'border border-current bg-transparent hover:bg-black/5 dark:hover:bg-white/8',
};

const sizes: Record<Size, string> = {
    xs: 'px-2.5 py-1 text-xs gap-1',
    sm: 'px-3 py-1.5 text-sm gap-1.5',
    md: 'px-4 py-2 text-sm gap-2',
    lg: 'px-6 py-3 text-base gap-2.5',
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ variant = 'primary', size = 'md', loading, icon, iconRight, fullWidth, className, children, disabled, onClick, ...rest }, ref) => {
        const btnRef = useRef<HTMLButtonElement>(null);

        const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
            // Ripple effect
            const btn = (ref as React.RefObject<HTMLButtonElement>)?.current || btnRef.current;
            if (btn) {
                const rect = btn.getBoundingClientRect();
                const ripple = document.createElement('span');
                const size = Math.max(rect.width, rect.height);
                ripple.style.cssText = `position:absolute;border-radius:50%;width:${size}px;height:${size}px;top:${e.clientY - rect.top - size / 2}px;left:${e.clientX - rect.left - size / 2}px;background:rgba(255,255,255,0.3);transform:scale(0);animation:ripple 0.6s linear;pointer-events:none;`;
                btn.style.position = 'relative';
                btn.style.overflow = 'hidden';
                btn.appendChild(ripple);
                setTimeout(() => ripple.remove(), 600);
            }
            onClick?.(e);
        };

        return (
            <motion.button
                ref={ref || btnRef}
                whileTap={{ scale: 0.97 }}
                className={clsx(
                    'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 cursor-pointer select-none',
                    'disabled:opacity-50 disabled:cursor-not-allowed',
                    variants[variant],
                    sizes[size],
                    fullWidth && 'w-full',
                    className,
                )}
                disabled={disabled || loading}
                onClick={handleClick}
                {...(rest as any)}
            >
                {loading ? (
                    <span className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : icon}
                {children}
                {!loading && iconRight}
            </motion.button>
        );
    }
);
Button.displayName = 'Button';
export default Button;
