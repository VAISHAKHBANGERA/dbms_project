import React, { useState } from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Search, CheckCircle, XCircle } from 'lucide-react';
import { Input } from '../../components/ui/Input';

const mockRecruiters = [
    { id: 1, company: 'Google', rep: 'Sundar P.', email: 'hr@google.com', status: 'Approved', joined: 'Sep 10, 2026' },
    { id: 2, company: 'NextTech Startup', rep: 'John D.', email: 'john@nexttech.io', status: 'Pending', joined: 'Oct 8, 2026' },
    { id: 3, company: 'FinanceCorp', rep: 'Jane S.', email: 'careers@financecorp.net', status: 'Approved', joined: 'Sep 15, 2026' },
];

export function AdminRecruiters() {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-[var(--color-primary)]">Recruiter Management</h1>
                    <p className="text-[var(--color-secondary)] mt-1">Approve new company registrations and manage access.</p>
                </div>
            </div>

            <div className="bg-white p-4 rounded-lg border border-[var(--color-border)] shadow-sm max-w-md relative">
                <Search className="absolute left-7 top-6 h-5 w-5 text-gray-400" />
                <Input
                    className="pl-10 h-10"
                    placeholder="Search companies or representatives..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <Card>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase border-b border-[var(--color-border)]">
                                <tr>
                                    <th className="px-6 py-4">Company Name</th>
                                    <th className="px-6 py-4">Representative</th>
                                    <th className="px-6 py-4">Contact Email</th>
                                    <th className="px-6 py-4">Requested On</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--color-border)]">
                                {mockRecruiters.map(rec => (
                                    <tr key={rec.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 font-bold text-[var(--color-primary)]">{rec.company}</td>
                                        <td className="px-6 py-4 text-gray-700">{rec.rep}</td>
                                        <td className="px-6 py-4 text-gray-500">{rec.email}</td>
                                        <td className="px-6 py-4 text-gray-500">{rec.joined}</td>
                                        <td className="px-6 py-4">
                                            <Badge variant={rec.status === 'Approved' ? 'success' : 'warning'}>{rec.status}</Badge>
                                        </td>
                                        <td className="px-6 py-4">
                                            {rec.status === 'Pending' ? (
                                                <div className="flex items-center gap-2">
                                                    <Button variant="outline" className="border-green-200 text-green-600 hover:bg-green-50 px-3 py-1 text-xs">Approve</Button>
                                                    <Button variant="outline" className="border-red-200 text-red-600 hover:bg-red-50 px-3 py-1 text-xs">Reject</Button>
                                                </div>
                                            ) : (
                                                <Button variant="ghost" className="text-red-500 hover:text-red-700 px-3 py-1 text-xs">Revoke Access</Button>
                                            )}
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
