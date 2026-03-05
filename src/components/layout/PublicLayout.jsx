import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Button } from '../ui/Button';

export function PublicLayout() {
    return (
        <div className="min-h-screen bg-white flex flex-col" style={{ fontFamily: "'Inter', 'Poppins', sans-serif" }}>
            {/* Header */}
            <header className="sticky top-0 z-50 bg-[var(--color-primary)] border-b border-[var(--color-border-dark)] shadow-xl">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="w-9 h-9 rounded-lg bg-[var(--color-gold)] flex items-center justify-center shadow-lg">
                            <span className="text-[var(--color-primary)] font-black text-lg">P</span>
                        </div>
                        <span className="text-xl font-bold text-white tracking-tight">
                            Placement<span className="text-[var(--color-gold)]">Portal</span>
                        </span>
                    </Link>

                    {/* Nav Links */}
                    <nav className="hidden md:flex items-center gap-8">
                        {['Statistics', 'Top Recruiters', 'Upcoming Drives', 'Success Stories'].map((label) => (
                            <a
                                key={label}
                                href={`#${label.toLowerCase().replace(/ /g, '-')}`}
                                className="text-sm font-medium text-gray-300 hover:text-[var(--color-gold)] transition-colors duration-200"
                            >
                                {label}
                            </a>
                        ))}
                    </nav>

                    {/* CTA Buttons */}
                    <div className="flex items-center gap-3">
                        <Link to="/login">
                            <Button variant="outline" size="md">Log In</Button>
                        </Link>
                        <Link to="/register">
                            <Button variant="gold" size="md">Register</Button>
                        </Link>
                    </div>
                </div>
            </header>

            {/* Content */}
            <main className="flex-1">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="bg-[var(--color-primary)] text-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                        <div className="col-span-1 md:col-span-2">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-9 h-9 rounded-lg bg-[var(--color-gold)] flex items-center justify-center">
                                    <span className="text-[var(--color-primary)] font-black text-lg">P</span>
                                </div>
                                <span className="text-xl font-bold text-white">
                                    Placement<span className="text-[var(--color-gold)]">Portal</span>
                                </span>
                            </div>
                            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                                Empowering students and connecting them with top-tier organizations. The official institutional placement management system.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-bold text-[var(--color-gold)] mb-5 text-sm uppercase tracking-wider">Quick Links</h4>
                            <ul className="space-y-3 text-gray-400 text-sm">
                                <li><Link to="/login" className="hover:text-[var(--color-gold)] transition-colors">Student Login</Link></li>
                                <li><Link to="/login" className="hover:text-[var(--color-gold)] transition-colors">Recruiter Login</Link></li>
                                <li><a href="#" className="hover:text-[var(--color-gold)] transition-colors">Placement Policy</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold text-[var(--color-gold)] mb-5 text-sm uppercase tracking-wider">Contact</h4>
                            <ul className="space-y-3 text-gray-400 text-sm">
                                <li>placement@college.edu</li>
                                <li>+91 98765 43210</li>
                                <li>Mon – Fri, 9am – 5pm</li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-12 pt-8 border-t border-[var(--color-border-dark)] flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                        <span>© {new Date().getFullYear()} PlacementPortal. All rights reserved.</span>
                        <span>Built for institutional excellence.</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
