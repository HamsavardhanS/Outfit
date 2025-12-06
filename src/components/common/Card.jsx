import { forwardRef } from 'react';

const Card = forwardRef(({
    children,
    variant = 'default',
    hover3d = false,
    className = '',
    ...props
}, ref) => {
    const baseStyles = 'rounded-xl overflow-hidden transition-all duration-300';

    const variants = {
        default: 'bg-white dark:bg-gray-800 shadow-md hover:shadow-xl',
        glass: 'glass-card',
        gradient: 'bg-gradient-to-br from-purple-500/10 to-pink-500/10 dark:from-purple-500/20 dark:to-pink-500/20 backdrop-blur-sm border border-purple-200/20 dark:border-purple-700/20',
    };

    const hoverClass = hover3d ? 'card-3d' : '';

    return (
        <div
            ref={ref}
            className={`${baseStyles} ${variants[variant]} ${hoverClass} ${className}`}
            {...props}
        >
            {children}
        </div>
    );
});

Card.displayName = 'Card';

export default Card;
