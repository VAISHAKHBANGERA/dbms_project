import React from 'react';
import { Card, CardContent, CardTitle, CardHeader } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Calendar, CheckCircle2, FileText, Briefcase, TrendingUp, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const stats = [
    { name: 'Applications', value: 4, sub: 'Active', icon: Briefcase, color: '#2563EB', bg: '#EFF6FF' },
    { name: 'Interviews', value: 2, sub: 'Scheduled', icon: Calendar, color: '#7C3AED', bg: '#F5F3FF' },
    { name: 'Offers Received', value: 1, sub: 'This season', icon: CheckCircle2, color: '#16A34A', bg: '#F0FDF4' },
    { name: 'Profile Completeness', value: '85%', sub: 'Update now', icon: FileText, color: '#C9A84C', bg: '#FFFBEB' },
];

const applications = [
    { id: 1, company: 'TechCorp', role: 'Frontend Engineer', applied: 'Oct 1', status: 'Shortlisted' },
    { id: 2, company: 'GlobalSystems', role: 'Backend Engineer', applied: 'Oct 5', status: 'Applied' },
    { id: 3, company: 'InnovateInc', role: 'Data Analyst', applied: 'Oct 8', status: 'Test Scheduled' },
];

const drives = [
    { id: 1, company: 'FinTech Hub', role: 'SRE', date: 'Oct 15', status: 'Eligible' },
    { id: 2, company: 'Nexus Corp', role: 'Data Scientist', date: 'Oct 20', status: 'Eligible' },
];

const statusColor = {
    'Applied': 'default',
    'Shortlisted': 'success',
    'Test Scheduled': 'warning',
    'Interview': 'gold',
    'Rejected': 'danger',
};

export function StudentOverview() {
    return (
        <div className="space-y-8">

            {/* Banner */}
            <div className="relative rounded-2xl overflow-hidden px-8 py-7 flex items-center justify-between"
                style={{ background: 'linear-gradient(135deg, #0B1527 0%, #112240 100%)' }}>
                <div className="absolute right-0 top-0 h-full w-48 opacity-5"
                    style={{ background: 'radial-gradient(circle at right, #C9A84C, transparent)' }} />
                <div>
                    <h1 className="text-2xl font-extrabold text-white">Welcome back, Student!</h1>
                    <p className="text-gray-300 mt-2 text-sm">Your profile is <span className="font-bold text-[#C9A84C]">85% complete</span>. Upload your resume to maximize visibility.</p>
                </div>
                <Link to="/dashboard/student/profile">
                    <Button variant="gold" size="md">Complete Profile</Button>
                </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {stats.map(s => {
                    const Icon = s.icon;
                    return (
                        <Card key={s.name}>
                            <CardContent className="p-6">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <p className="text-sm font-semibold text-gray-500">{s.name}</p>
                                        <p className="text-3xl font-extrabold text-[var(--color-primary)] mt-2">{s.value}</p>
                                        <p className="text-xs text-gray-400 mt-1">{s.sub}</p>
                                    </div>
                                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                                        style={{ backgroundColor: s.bg }}>
                                        <Icon size={22} style={{ color: s.color }} />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Tables Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Applications */}
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>My Applications</CardTitle>
                            <Link to="/dashboard/student/profile">
                                <Button variant="ghost" size="sm">View All</Button>
                            </Link>
                        </CardHeader>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="bg-gray-50 border-y border-[var(--color-border)] text-xs font-bold uppercase text-gray-500 tracking-wider">
                                        <th className="px-6 py-3 text-left">Company</th>
                                        <th className="px-6 py-3 text-left">Role</th>
                                        <th className="px-6 py-3 text-left">Status</th>
                                        <th className="px-6 py-3 text-left">Applied</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[var(--color-border)]">
                                    {applications.map(a => (
                                        <tr key={a.id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 font-bold text-[var(--color-primary)]">{a.company}</td>
                                            <td className="px-6 py-4 text-gray-600">{a.role}</td>
                                            <td className="px-6 py-4"><Badge variant={statusColor[a.status] || 'default'}>{a.status}</Badge></td>
                                            <td className="px-6 py-4 text-gray-500">{a.applied}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </div>

                {/* Upcoming Drives */}
                <div>
                    <Card>
                        <CardHeader>
                            <CardTitle>Eligible Drives</CardTitle>
                        </CardHeader>
                        <div className="divide-y divide-[var(--color-border)]">
                            {drives.map(d => (
                                <div key={d.id} className="p-5 hover:bg-gray-50 transition-colors">
                                    <h4 className="font-bold text-[var(--color-primary)]">{d.company}</h4>
                                    <p className="text-sm text-gray-500 mt-0.5">{d.role}</p>
                                    <div className="flex items-center justify-between mt-3">
                                        <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: '#C9A84C' }}>
                                            <Clock size={13} /> {d.date}
                                        </div>
                                        <Badge variant="success">{d.status}</Badge>
                                    </div>
                                </div>
                            ))}
                            <div className="p-4 text-center">
                                <Link to="/dashboard/student/jobs" className="text-sm font-bold hover:underline" style={{ color: 'var(--color-primary)' }}>
                                    Browse All Jobs →
                                </Link>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
