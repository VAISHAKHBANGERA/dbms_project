import React, { useState } from 'react';
import { Card, CardContent, CardTitle, CardHeader } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';

export function AdminDrives() {
    const [isAddingMode, setIsAddingMode] = useState(false);

    const drives = [
        { id: 1, company: 'TechCorp', date: 'Oct 15, 2026', roles: 2, registered: 150, status: 'Upcoming' },
        { id: 2, company: 'InnovateInc', date: 'Oct 20, 2026', roles: 1, registered: 90, status: 'Registration Open' },
        { id: 3, company: 'FinanceHub', date: 'Oct 10, 2026', roles: 3, registered: 200, status: 'Completed' }
    ];

    if (isAddingMode) {
        return (
            <div className="max-w-2xl mx-auto space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-[var(--color-primary)]">Schedule New Drive</h1>
                    <Button variant="ghost" onClick={() => setIsAddingMode(false)}>Cancel</Button>
                </div>
                <Card>
                    <CardContent className="p-6 space-y-4">
                        <div className="space-y-4">
                            <Input label="Company Name" placeholder="e.g. Amazon" />
                            <Input label="Target Drive Date" type="date" />
                            <div className="flex flex-col gap-1.5 w-full">
                                <label className="text-sm font-medium text-[var(--color-secondary)]">Recruiter Account (Link to Recruiter)</label>
                                <select className="flex h-10 w-full rounded-md border border-[var(--color-border)] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]">
                                    <option>Select existing recruiter...</option>
                                    <option>TechCorp HR Team</option>
                                    <option>InnovateInc Careers</option>
                                </select>
                            </div>
                            <div className="flex flex-col gap-1.5 w-full">
                                <label className="text-sm font-medium text-[var(--color-secondary)]">Notes/Instructions</label>
                                <textarea className="flex min-h-[100px] w-full rounded-md border border-[var(--color-border)] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]" placeholder="Pre-placement talk details..."></textarea>
                            </div>
                        </div>
                        <div className="pt-4 flex justify-end">
                            <Button variant="primary">Create Drive</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-[var(--color-border)]">
                <div>
                    <h1 className="text-2xl font-bold text-[var(--color-primary)]">Placement Drives</h1>
                </div>
                <Button variant="primary" onClick={() => setIsAddingMode(true)}>Schedule New Drive</Button>
            </div>

            <Card>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase border-b border-[var(--color-border)]">
                                <tr>
                                    <th className="px-6 py-4">Company</th>
                                    <th className="px-6 py-4">Drive Date</th>
                                    <th className="px-6 py-4">Roles Offered</th>
                                    <th className="px-6 py-4">Students Registered</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--color-border)]">
                                {drives.map(drive => (
                                    <tr key={drive.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 font-bold text-[var(--color-primary)]">{drive.company}</td>
                                        <td className="px-6 py-4 text-gray-600">{drive.date}</td>
                                        <td className="px-6 py-4 text-center">{drive.roles}</td>
                                        <td className="px-6 py-4 text-center">{drive.registered}</td>
                                        <td className="px-6 py-4">
                                            <Badge variant={drive.status === 'Completed' ? 'default' : drive.status === 'Upcoming' ? 'warning' : 'success'}>
                                                {drive.status}
                                            </Badge>
                                        </td>
                                        <td className="px-6 py-4">
                                            <Button variant="outline" size="sm">Manage</Button>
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
