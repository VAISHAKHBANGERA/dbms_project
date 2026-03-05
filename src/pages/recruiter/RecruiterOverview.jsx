import React from 'react';
import { Card, CardContent, CardTitle, CardHeader } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Users, FileText, CheckCircle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const stats = [
    { name: 'Active Postings', value: 3, icon: FileText, color: '#2563EB', bg: '#EFF6FF' },
    { name: 'Total Applicants', value: 145, icon: Users, color: '#7C3AED', bg: '#F5F3FF' },
    { name: 'Shortlisted', value: 24, icon: CheckCircle, color: '#16A34A', bg: '#F0FDF4' },
    { name: 'Interviews Pending', value: 8, icon: Clock, color: '#C9A84C', bg: '#FFFBEB' },
];

const recent = [
    { id: 1, name: 'Rahul Desai', role: 'Frontend Engineer', cgpa: 8.5, status: 'Applied' },
    { id: 2, name: 'Sarah Jenkins', role: 'Backend Engineer', cgpa: 9.0, status: 'Shortlisted' },
    { id: 3, name: 'Amit Kumar', role: 'Data Analyst', cgpa: 7.8, status: 'Applied' },
];

export function RecruiterOverview() {
    return (
        <div className="space-y-8">

            {/* Banner */}
            <div className="relative rounded-2xl overflow-hidden px-8 py-7 flex items-center justify-between"
                style={{ background: 'linear-gradient(135deg, #0B1527 0%, #112240 100%)' }}>
                <div>
                    <h1 className="text-2xl font-extrabold text-white">Recruiter Dashboard</h1>
                    <p className="text-gray-300 mt-2 text-sm">Manage your job postings and review applicants efficiently.</p>
                </div>
                <Link to="/dashboard/recruiter/jobs">
                    <Button variant="gold">Post New Job</Button>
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
                                    </div>
                                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: s.bg }}>
                                        <Icon size={22} style={{ color: s.color }} />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Recent Applicants */}
            <Card>
                <CardHeader>
                    <CardTitle>Recent Applicants</CardTitle>
                    <Link to="/dashboard/recruiter/applicants">
                        <Button variant="ghost" size="sm">View All</Button>
                    </Link>
                </CardHeader>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="bg-gray-50 border-y border-[var(--color-border)] text-xs font-bold uppercase text-gray-500 tracking-wider">
                                <th className="px-6 py-3 text-left">Name</th>
                                <th className="px-6 py-3 text-left">Role</th>
                                <th className="px-6 py-3 text-left">CGPA</th>
                                <th className="px-6 py-3 text-left">Status</th>
                                <th className="px-6 py-3 text-left">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--color-border)]">
                            {recent.map(a => (
                                <tr key={a.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 font-bold text-[var(--color-primary)]">{a.name}</td>
                                    <td className="px-6 py-4 text-gray-600">{a.role}</td>
                                    <td className="px-6 py-4 font-semibold text-[var(--color-primary)]">{a.cgpa}</td>
                                    <td className="px-6 py-4"><Badge variant={a.status === 'Shortlisted' ? 'success' : 'default'}>{a.status}</Badge></td>
                                    <td className="px-6 py-4">
                                        <button className="text-xs font-bold hover:underline" style={{ color: '#C9A84C' }}>Review →</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}
