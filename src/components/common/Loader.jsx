import { Loader2 } from 'lucide-react';

export const Loader = ({ size = 'md', className = '' }) => {
    const sizes = {
        sm: 'w-4 h-4',
        md: 'w-8 h-8',
        lg: 'w-12 h-12',
        xl: 'w-16 h-16',
    };

    return (
        <div className={`flex items-center justify-center ${className}`}>
            <Loader2 className={`${sizes[size]} animate-spin text-neon-purple`} />
        </div>
    );
};

export const PageLoader = () => {
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm z-50">
            <div className="text-center">
                <Loader size="xl" />
                <p className="mt-4 text-lg font-semibold text-gray-700 dark:text-gray-300">
                    Loading...
                </p>
            </div>
        </div>
    );
};

export const Skeleton = ({ className = '', variant = 'default' }) => {
    const variants = {
        default: 'h-4 w-full',
        text: 'h-4 w-3/4',
        title: 'h-8 w-1/2',
        avatar: 'h-12 w-12 rounded-full',
        card: 'h-64 w-full',
        image: 'aspect-square w-full',
    };

    return (
        <div className={`shimmer rounded ${variants[variant]} ${className}`} />
    );
};

export const ProductCardSkeleton = () => {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 space-y-4">
            <Skeleton variant="image" />
            <Skeleton variant="title" />
            <Skeleton variant="text" />
            <div className="flex justify-between items-center">
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-10 w-24" />
            </div>
        </div>
    );
};

export default Loader;
