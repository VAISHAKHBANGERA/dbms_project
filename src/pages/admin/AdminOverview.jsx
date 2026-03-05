import React from 'react';
import { Card, CardContent, CardTitle, CardHeader } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Building2, GraduationCap, Percent, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const stats = [
    { name: 'Total Registered Students', value: 1250, icon: GraduationCap, color: 'text-blue-500', bg: 'bg-blue-50' },
    { name: 'Onboarded Recruiters', value: 85, icon: Building2, color: 'text-purple-500', bg: 'bg-purple-50' },
    { name: 'Placement Percentage', value: '82%', icon: Percent, color: 'text-green-500', bg: 'bg-green-50' },
    { name: 'Average CTC (LPA)', value: '11.5', icon: TrendingUp, color: 'text-yellow-500', bg: 'bg-yellow-50' }
];

const branchData = [
    { name: 'CSE', placed: 240, total: 250 },
    { name: 'IT', placed: 180, total: 195 },
    { name: 'ECE', placed: 150, total: 200 },
    { name: 'ME', placed: 90, total: 150 },
    { name: 'CE', placed: 60, total: 120 },
];

export function AdminOverview() {
    return (
        <div className="space-y-6 max-w-7xl mx-auto">
            <div className="flex justify-between items-center pb-4 border-b border-[var(--color-border)]">
                <div>
                    <h1 className="text-2xl font-bold text-[var(--color-primary)]">Admin Dashboard</h1>
                    <p className="text-[var(--color-secondary)] mt-1">High-level overview of placement statistics.</p>
                </div>
                <Button variant="outline" className="text-[var(--color-primary)]">Download Placement Report (PDF)</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map(stat => {
                    const Icon = stat.icon;
                    return (
                        <Card key={stat.name}>
                            <CardContent className="p-6 flex items-center gap-4">
                                <div className={`p-3 rounded-lg ${stat.bg}`}>
                                    <Icon className={`w-6 h-6 ${stat.color}`} />
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-[var(--color-primary)]">{stat.value}</div>
                                    <div className="text-sm font-medium text-[var(--color-secondary)]">{stat.name}</div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="h-96">
                    <CardHeader>
                        <CardTitle>Department-wise Placement</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px] w-full pt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={branchData}>
                                <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                                <YAxis tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                                <Tooltip cursor={{ fill: '#f1f5f9' }} />
                                <Bar dataKey="placed" fill="var(--color-accent)" radius={[4, 4, 0, 0]} name="Placed Students" />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Recent Activity Logger</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 border-t border-[var(--color-border)]">
                        <div className="divide-y divide-[var(--color-border)] h-[300px] overflow-y-auto">
                            {[
                                { time: '10 mins ago', msg: 'New Recruiter "Meta" registered and pending approval.', type: 'Warning' },
                                { time: '1 hour ago', msg: 'Job posting "SDE-1" by TechCorp approved.', type: 'Success' },
                                { time: '3 hours ago', msg: '25 students uploaded new resumes.', type: 'Info' },
                                { time: '1 day ago', msg: 'Placement drive for GlobalSystems concluded.', type: 'Success' },
                            ].map((log, idx) => (
                                <div key={idx} className="p-4 hover:bg-gray-50 flex flex-col gap-1">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm font-semibold text-[var(--color-primary)]">{log.msg}</span>
                                        <Badge variant={log.type.toLowerCase()}>{log.type}</Badge>
                                    </div>
                                    <span className="text-xs text-gray-500">{log.time}</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
