import React, { forwardRef } from 'react';

export const Input = forwardRef(({ className = '', label, error, ...props }, ref) => {
    return (
        <div className="flex flex-col gap-1.5 w-full">
            {label && (
                <label className="text-sm font-semibold text-[var(--color-secondary)]">
                    {label}
                </label>
            )}
            <input
                ref={ref}
                className={`flex h-11 w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-[var(--color-primary)] placeholder:text-gray-400 transition-all
          focus:outline-none focus:ring-2 focus:ring-[var(--color-gold)] focus:border-[var(--color-gold)]
          disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-gray-50
          ${error
                        ? 'border-[var(--color-danger)] focus:ring-[var(--color-danger)]'
                        : 'border-[var(--color-border)] hover:border-gray-400'
                    } ${className}`}
                {...props}
            />
            {error && (
                <span className="text-xs text-[var(--color-danger)] font-medium">{error}</span>
            )}
        </div>
    );
});

Input.displayName = 'Input';
