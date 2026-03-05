import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../../store/authStore';
import { authAPI } from '../../services/api';
import { GraduationCap, Building2, Shield, Eye, EyeOff } from 'lucide-react';

const roleConfig = {
    student: { label: 'Student', icon: GraduationCap, path: '/dashboard/student' },
    recruiter: { label: 'Recruiter', icon: Building2, path: '/dashboard/recruiter' },
    admin: { label: 'Admin/TPO', icon: Shield, path: '/dashboard/admin' },
};

export function LoginPage() {
    const [role, setRole] = useState('student');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPwd, setShowPwd] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const login = useAuthStore(s => s.login);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const res = await authAPI.login({ email, password });
            const { token, user } = res.data;
            login(user, token);
            navigate(roleConfig[user.role]?.path || '/dashboard/student');
        } catch (err) {
            // If backend offline, fall back to mock login for demo
            if (!err.response || err.code === 'ERR_NETWORK') {
                login({ id: 1, name: email.split('@')[0] || 'User', email, role }, 'mock-token');
                navigate(roleConfig[role].path);
            } else {
                setError(err.response?.data?.error || 'Login failed. Please check your credentials.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-80px)] flex">
            {/* LEFT PANEL */}
            <div
                className="hidden lg:flex flex-col justify-between w-5/12 p-16 relative overflow-hidden"
                style={{ background: 'linear-gradient(160deg, #0B1527 0%, #112240 100%)' }}
            >
                <div className="absolute -bottom-16 -right-16 w-80 h-80 rounded-full opacity-10"
                    style={{ background: 'radial-gradient(circle, #C9A84C, transparent)' }} />
                <div>
                    <p className="text-xs font-bold uppercase tracking-widest mb-12" style={{ color: '#C9A84C' }}>
                        PlacementPortal
                    </p>
                    <h1 className="text-4xl font-extrabold text-white leading-tight mb-6">
                        Your Career Starts<br />
                        <span style={{ color: '#C9A84C' }}>Here Today</span>
                    </h1>
                    <p className="text-gray-400 leading-relaxed">
                        Access placement drives, track applications, connect with top recruiters — all in one institutional platform.
                    </p>
                </div>
                <div className="space-y-4">
                    {[
                        { stat: '289', label: 'Companies Recruited' },
                        { stat: '926', label: 'Total Selections (2024-25)' },
                        { stat: '59 LPA', label: 'Highest Package 2025' },
                    ].map(({ stat, label }) => (
                        <div key={stat} className="flex items-center gap-4 p-4 rounded-xl"
                            style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(201,168,76,0.15)' }}>
                            <span className="text-2xl font-extrabold" style={{ color: '#C9A84C' }}>{stat}</span>
                            <span className="text-gray-400 text-sm font-medium">{label}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* RIGHT PANEL */}
            <div className="flex-1 flex items-center justify-center p-8 bg-[var(--color-bg)]">
                <div className="w-full max-w-md">
                    <div className="mb-10">
                        <h2 className="text-3xl font-extrabold text-[var(--color-primary)]">Welcome back</h2>
                        <p className="text-gray-500 mt-2">Sign in to your account to continue</p>
                    </div>

                    {/* Role Selector */}
                    <div className="grid grid-cols-3 gap-2 p-1.5 rounded-xl bg-gray-100 mb-8">
                        {Object.entries(roleConfig).map(([key, cfg]) => {
                            const Icon = cfg.icon;
                            return (
                                <button key={key} type="button" onClick={() => setRole(key)}
                                    className={`flex flex-col items-center gap-1.5 py-3 px-2 rounded-lg text-xs font-bold transition-all duration-200 ${role === key ? 'bg-[var(--color-primary)] text-white shadow-md' : 'text-gray-500 hover:text-[var(--color-primary)]'
                                        }`}>
                                    <Icon size={18} />{cfg.label}
                                </button>
                            );
                        })}
                    </div>

                    <Card>
                        <CardContent className="p-8">
                            <form onSubmit={handleSubmit} className="space-y-5">
                                {error && (
                                    <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                                        <span>{error}</span>
                                    </div>
                                )}
                                <Input label="Email Address" type="email" placeholder="you@college.edu"
                                    value={email} onChange={e => setEmail(e.target.value)} required />
                                <div className="relative">
                                    <Input label="Password" type={showPwd ? 'text' : 'password'} placeholder="Enter your password"
                                        value={password} onChange={e => setPassword(e.target.value)} required />
                                    <button type="button" onClick={() => setShowPwd(!showPwd)}
                                        className="absolute right-3 top-9 text-gray-400 hover:text-gray-600">
                                        {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input type="checkbox" className="w-4 h-4 rounded border-gray-300 accent-yellow-600" />
                                        <span className="text-gray-600 font-medium">Remember me</span>
                                    </label>
                                    <a href="#" className="font-semibold hover:underline" style={{ color: '#C9A84C' }}>Forgot password?</a>
                                </div>
                                <Button type="submit" variant="gold" size="lg" className="w-full mt-2" disabled={loading}>
                                    {loading ? 'Signing in...' : `Sign In as ${roleConfig[role].label}`}
                                </Button>
                            </form>
                            <p className="text-center text-sm text-gray-500 mt-6">
                                Don't have an account?{' '}
                                <Link to="/register" className="font-bold hover:underline" style={{ color: 'var(--color-primary)' }}>Register here</Link>
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
