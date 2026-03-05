import React from 'react';

export function Badge({ children, variant = 'default', className = '' }) {
    const variants = {
        default: 'bg-gray-100 text-gray-700',
        primary: 'bg-[var(--color-primary)] text-white',
        gold: 'bg-yellow-100 text-yellow-800 border border-yellow-200',
        success: 'bg-green-100 text-green-800',
        warning: 'bg-orange-100 text-orange-700',
        danger: 'bg-red-100 text-red-700',
        info: 'bg-blue-100 text-blue-700',
        accent: 'bg-blue-100 text-blue-700',
    };

    return (
        <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide ${variants[variant] || variants.default} ${className}`}
        >
            {children}
        </span>
    );
}
