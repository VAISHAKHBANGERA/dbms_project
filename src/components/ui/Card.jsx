import React from 'react';

export function Card({ className = '', children, ...props }) {
    return (
        <div
            className={`bg-white rounded-xl border border-[var(--color-border)] shadow-sm overflow-hidden ${className}`}
            {...props}
        >
            {children}
        </div>
    );
}

export function CardHeader({ className = '', children, ...props }) {
    return (
        <div className={`px-6 py-4 border-b border-[var(--color-border)] flex items-center justify-between ${className}`} {...props}>
            {children}
        </div>
    );
}

export function CardTitle({ className = '', children, ...props }) {
    return (
        <h3 className={`font-bold text-lg text-[var(--color-primary)] ${className}`} {...props}>
            {children}
        </h3>
    );
}

export function CardContent({ className = '', children, ...props }) {
    return (
        <div className={`p-6 ${className}`} {...props}>
            {children}
        </div>
    );
}

export function CardFooter({ className = '', children, ...props }) {
    return (
        <div className={`px-6 py-4 border-t border-[var(--color-border)] bg-gray-50 ${className}`} {...props}>
            {children}
        </div>
    );
}
