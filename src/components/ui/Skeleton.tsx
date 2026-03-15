import { clsx } from 'clsx';



export function Skeleton({ className, rounded = false }: { className?: string; rounded?: boolean }) {
    return <div className={clsx('shimmer', rounded ? 'rounded-full' : 'rounded-lg', className)} />;
}

export function SkeletonCard() {
    return (
        <div className="bg-white dark:bg-[#0D1B2E] rounded-2xl border border-slate-100 dark:border-[#1A2D45] p-5">
            <div className="flex items-start justify-between mb-4">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-9 w-9" rounded />
            </div>
            <Skeleton className="h-8 w-24 mb-2" />
            <Skeleton className="h-3 w-20" />
        </div>
    );
}

export function SkeletonRow() {
    return (
        <div className="flex items-center gap-4 p-4 border-b border-slate-100 dark:border-[#1A2D45]">
            <Skeleton className="h-10 w-10" rounded />
            <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-3 w-28" />
            </div>
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-6 w-16" />
        </div>
    );
}

export function SkeletonTable({ rows = 5 }: { rows?: number }) {
    return (
        <div>
            {Array.from({ length: rows }).map((_, i) => <SkeletonRow key={i} />)}
        </div>
    );
}

export default Skeleton;
