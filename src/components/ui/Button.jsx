import React from 'react';

export function Button({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    ...props
}) {
    const base = 'inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer select-none';

    const variants = {
        primary: 'bg-[var(--color-primary)] text-white hover:bg-[var(--color-secondary)] focus:ring-[var(--color-primary)]',
        gold: 'bg-[var(--color-gold)] text-[var(--color-primary)] hover:bg-[var(--color-gold-dark)] hover:text-white focus:ring-[var(--color-gold)] shadow-md shadow-yellow-900/20',
        outline: 'border-2 border-[var(--color-gold)] text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[var(--color-primary)] focus:ring-[var(--color-gold)]',
        ghost: 'text-[var(--color-text-muted)] hover:bg-gray-100 hover:text-[var(--color-primary)] focus:ring-gray-200',
        danger: 'bg-[var(--color-danger)] text-white hover:opacity-90 focus:ring-red-400',
        white: 'bg-white text-[var(--color-primary)] hover:bg-gray-50 border border-[var(--color-border)] focus:ring-gray-200',
    };

    const sizes = {
        sm: 'h-8 px-4 text-xs gap-1.5',
        md: 'h-10 px-5 text-sm gap-2',
        lg: 'h-12 px-8 text-base gap-2.5',
        xl: 'h-14 px-10 text-lg gap-3',
    };

    return (
        <button
            className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}
