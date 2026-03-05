import React, { useState } from 'react';
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import {
    LayoutDashboard, Briefcase, User, Settings, LogOut,
    Bell, Menu, X, ChevronRight
} from 'lucide-react';

function getNavItems(role) {
    switch (role) {
        case 'student':
            return [
                { path: '/dashboard/student', label: 'Overview', icon: LayoutDashboard },
                { path: '/dashboard/student/jobs', label: 'Job Board', icon: Briefcase },
                { path: '/dashboard/student/profile', label: 'My Profile', icon: User },
                { path: '/dashboard/student/settings', label: 'Settings', icon: Settings },
            ];
        case 'recruiter':
            return [
                { path: '/dashboard/recruiter', label: 'Overview', icon: LayoutDashboard },
                { path: '/dashboard/recruiter/jobs', label: 'My Jobs', icon: Briefcase },
                { path: '/dashboard/recruiter/applicants', label: 'Applicants', icon: User },
            ];
        case 'admin':
            return [
                { path: '/dashboard/admin', label: 'Overview', icon: LayoutDashboard },
                { path: '/dashboard/admin/drives', label: 'Placement Drives', icon: Briefcase },
                { path: '/dashboard/admin/recruiters', label: 'Recruiters', icon: User },
            ];
        default:
            return [];
    }
}

function getRoleLabel(role) {
    return role === 'admin' ? 'Admin / TPO' : role === 'recruiter' ? 'Recruiter' : 'Student';
}

export function DashboardLayout({ role = 'student' }) {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const navItems = getNavItems(role);
    const navigate = useNavigate();
    const logout = useAuthStore(s => s.logout);
    const user = useAuthStore(s => s.user);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="flex h-screen overflow-hidden" style={{ backgroundColor: 'var(--color-bg)', fontFamily: "'Inter', sans-serif" }}>

            {/* SIDEBAR */}
            <aside
                className="flex flex-col transition-all duration-300"
                style={{
                    width: sidebarOpen ? '260px' : '72px',
                    minWidth: sidebarOpen ? '260px' : '72px',
                    backgroundColor: 'var(--color-sidebar)',
                    borderRight: '1px solid var(--color-border-dark)',
                }}
            >
                {/* Logo Area */}
                <div className="flex items-center gap-3 px-5 h-20 border-b border-[var(--color-border-dark)]">
                    <div className="w-9 h-9 rounded-lg bg-[var(--color-gold)] flex items-center justify-center flex-shrink-0">
                        <span className="text-[var(--color-primary)] font-black text-lg">P</span>
                    </div>
                    {sidebarOpen && (
                        <span className="text-lg font-bold text-white whitespace-nowrap">
                            Placement<span className="text-[var(--color-gold)]">Portal</span>
                        </span>
                    )}
                </div>

                {/* Role Badge */}
                {sidebarOpen && (
                    <div className="mx-4 my-4 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
                        <p className="text-xs text-gray-400 font-medium">Signed in as</p>
                        <p className="text-sm text-[var(--color-gold)] font-bold mt-0.5">{getRoleLabel(role)}</p>
                    </div>
                )}

                {/* Nav Links */}
                <nav className="flex-1 overflow-y-auto py-4 px-3">
                    <ul className="space-y-1">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <li key={item.path}>
                                    <NavLink
                                        to={item.path}
                                        end={item.path.split('/').length === 3}
                                        title={!sidebarOpen ? item.label : ''}
                                        className={({ isActive }) =>
                                            `flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all duration-150 group ${isActive
                                                ? 'bg-[var(--color-gold)] text-[var(--color-primary)] shadow-lg shadow-yellow-900/20'
                                                : 'text-gray-400 hover:bg-white/8 hover:text-white'
                                            }`
                                        }
                                    >
                                        <Icon size={18} className="flex-shrink-0" />
                                        {sidebarOpen && <span className="truncate">{item.label}</span>}
                                        {sidebarOpen && <ChevronRight size={14} className="ml-auto opacity-40" />}
                                    </NavLink>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                {/* Logout */}
                <div className="p-3 border-t border-[var(--color-border-dark)]">
                    <button
                        onClick={handleLogout}
                        title={!sidebarOpen ? 'Logout' : ''}
                        className="flex w-full items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-gray-400 hover:bg-red-500/10 hover:text-red-400 transition-all"
                    >
                        <LogOut size={18} className="flex-shrink-0" />
                        {sidebarOpen && <span>Logout</span>}
                    </button>
                </div>
            </aside>

            {/* MAIN AREA */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

                {/* Top Header Bar */}
                <header className="h-20 bg-white border-b border-[var(--color-border)] flex items-center justify-between px-6 gap-4 flex-shrink-0 shadow-sm">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-[var(--color-primary)] transition-colors"
                        >
                            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                        <div className="hidden md:block">
                            <h2 className="text-lg font-bold text-[var(--color-primary)] capitalize">
                                {getRoleLabel(role)} Dashboard
                            </h2>
                            <p className="text-xs text-gray-500">Welcome back{user?.name ? `, ${user.name}` : ''}!</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Notification Bell */}
                        <button className="relative p-2.5 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-[var(--color-primary)] transition-colors">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[var(--color-gold)]"></span>
                        </button>

                        {/* User Avatar */}
                        <div className="flex items-center gap-3 pl-4 border-l border-[var(--color-border)]">
                            <div
                                className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm text-white shadow-md"
                                style={{ backgroundColor: 'var(--color-primary)' }}
                            >
                                {(user?.name || role).charAt(0).toUpperCase()}
                            </div>
                            <div className="hidden md:block">
                                <p className="text-sm font-semibold text-[var(--color-primary)]">{user?.name || 'User'}</p>
                                <p className="text-xs text-gray-500 capitalize">{getRoleLabel(role)}</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
