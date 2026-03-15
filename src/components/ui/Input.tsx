import { clsx } from 'clsx';
import { type InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    hint?: string;
    icon?: React.ReactNode;
    iconRight?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(({ label, error, hint, icon, iconRight, className, ...rest }, ref) => {
    return (
        <div className="w-full">
            {label && <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">{label}</label>}
            <div className="relative">
                {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">{icon}</span>}
                <input
                    ref={ref}
                    className={clsx(
                        'w-full rounded-xl border bg-white dark:bg-[#0D1B2E] text-slate-800 dark:text-slate-100',
                        'placeholder:text-slate-400 dark:placeholder:text-slate-500',
                        'transition-all duration-200 focus:outline-none focus:ring-2',
                        'py-2.5 text-sm',
                        icon ? 'pl-10 pr-4' : 'px-4',
                        iconRight ? 'pr-10' : '',
                        error
                            ? 'border-red-400 focus:ring-red-300 dark:border-red-600'
                            : 'border-slate-200 dark:border-[#1A2D45] focus:ring-[#1B9C85]/30 focus:border-[#1B9C85]',
                        className,
                    )}
                    {...rest}
                />
                {iconRight && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">{iconRight}</span>}
            </div>
            {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
            {hint && !error && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
        </div>
    );
});
Input.displayName = 'Input';
export default Input;
