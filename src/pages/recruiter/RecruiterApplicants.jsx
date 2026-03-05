import React, { useState } from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Filter, Download, Search, CheckCircle, XCircle, CalendarClock } from 'lucide-react';

const mockApplicants = [
    { id: 1, name: 'Rahul Desai', role: 'Frontend Engineer', branch: 'Computer Science', cgpa: 8.5, status: 'Applied', skills: ['React', 'TS', 'Tailwind'] },
    { id: 2, name: 'Sarah Jenkins', role: 'Frontend Engineer', branch: 'Information Tech', cgpa: 9.0, status: 'Shortlisted', skills: ['React', 'Vue', 'CSS'] },
    { id: 3, name: 'Amit Kumar', role: 'Backend Engineer', branch: 'Computer Science', cgpa: 7.8, status: 'Test Scheduled', skills: ['Node.js', 'Express', 'MongoDB'] },
    { id: 4, name: 'Priya Sharma', role: 'Backend Engineer', branch: 'Electronics', cgpa: 8.2, status: 'Rejected', skills: ['Python', 'Django'] },
];

export function RecruiterApplicants() {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-lg border border-[var(--color-border)] shadow-sm">
                <div className="flex-1 w-full relative">
                    <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                    <Input
                        className="pl-10"
                        placeholder="Search by name, skills, or role..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <select className="h-10 px-3 rounded-md border border-[var(--color-border)] bg-white text-sm focus:ring-[var(--color-accent)] outline-none">
                        <option>All Roles</option>
                        <option>Frontend Engineer</option>
                        <option>Backend Engineer</option>
                    </select>
                    <Button variant="outline" className="gap-2"><Filter size={18} /> Filters</Button>
                    <Button variant="outline" className="gap-2 text-[var(--color-primary)]"><Download size={18} /> Export CSV</Button>
                </div>
            </div>

            <Card>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase border-b border-[var(--color-border)]">
                                <tr>
                                    <th className="px-6 py-4">Applicant Profile</th>
                                    <th className="px-6 py-4">Role Applied</th>
                                    <th className="px-6 py-4">Branch & CGPA</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4">Quick Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--color-border)]">
                                {mockApplicants.map(app => (
                                    <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="font-bold text-[var(--color-primary)] text-base">{app.name}</span>
                                                <div className="flex gap-1 mt-1 flex-wrap w-48">
                                                    {app.skills.map(s => <span key={s} className="text-xs bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">{s}</span>)}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 font-medium text-[var(--color-secondary)]">{app.role}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="text-gray-600">{app.branch}</span>
                                                <span className="font-semibold text-[var(--color-primary)] mt-1">{app.cgpa} CGPA</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <Badge variant={
                                                app.status === 'Shortlisted' ? 'success' :
                                                    app.status === 'Rejected' ? 'danger' :
                                                        app.status.includes('Test') ? 'warning' : 'primary'
                                            }>{app.status}</Badge>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <button className="p-1.5 text-gray-500 hover:text-[var(--color-success)] hover:bg-green-50 rounded-md transition-colors" title="Shortlist">
                                                    <CheckCircle size={18} />
                                                </button>
                                                <button className="p-1.5 text-gray-500 hover:text-[var(--color-warning)] hover:bg-yellow-50 rounded-md transition-colors" title="Schedule Interview">
                                                    <CalendarClock size={18} />
                                                </button>
                                                <button className="p-1.5 text-gray-500 hover:text-[var(--color-danger)] hover:bg-red-50 rounded-md transition-colors" title="Reject">
                                                    <XCircle size={18} />
                                                </button>
                                                <button className="ml-2 text-xs font-semibold text-[var(--color-accent)] hover:underline">View Resume</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
