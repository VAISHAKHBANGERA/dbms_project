import React, { useState } from 'react';
import { Card, CardContent, CardTitle, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';

export function RecruiterJobs() {
    const [isPosting, setIsPosting] = useState(false);

    const activeJobs = [
        { id: 1, role: 'Frontend Engineer', type: 'Full-time', applicants: 45, deadline: 'Oct 15, 2026', status: 'Active' },
        { id: 2, role: 'Backend Engineer', type: 'Full-time', applicants: 60, deadline: 'Oct 18, 2026', status: 'Active' },
    ];

    if (isPosting) {
        return (
            <div className="max-w-3xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-[var(--color-primary)]">Post a New Job</h1>
                    <Button variant="ghost" onClick={() => setIsPosting(false)}>Cancel</Button>
                </div>
                <Card>
                    <CardContent className="p-6 space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input label="Job Title / Role" placeholder="e.g. SDE-1" />
                            <div className="flex flex-col gap-1.5 w-full">
                                <label className="text-sm font-medium text-[var(--color-secondary)]">Employment Type</label>
                                <select className="flex h-10 w-full rounded-md border border-[var(--color-border)] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]">
                                    <option>Full-time</option>
                                    <option>Internship</option>
                                    <option>Part-time</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input label="Package details (e.g. 15 LPA)" placeholder="15 LPA" />
                            <Input label="CTC Base (Numbers only for filtering)" type="number" placeholder="15" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input label="Minimum CGPA Required" type="number" step="0.1" placeholder="7.5" />
                            <Input label="Application Deadline" type="date" />
                        </div>

                        <div className="flex flex-col gap-1.5 w-full">
                            <label className="text-sm font-medium text-[var(--color-secondary)]">Eligible Branches</label>
                            <div className="flex gap-4 p-3 border border-[var(--color-border)] rounded-md bg-white">
                                <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> Computer Science</label>
                                <label className="flex items-center gap-2"><input type="checkbox" defaultChecked /> Information Tech</label>
                                <label className="flex items-center gap-2"><input type="checkbox" /> Electronics</label>
                            </div>
                        </div>

                        <div className="flex flex-col gap-1.5 w-full">
                            <label className="text-sm font-medium text-[var(--color-secondary)]">Job Description</label>
                            <textarea
                                className="flex min-h-[120px] w-full rounded-md border border-[var(--color-border)] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
                                placeholder="Describe the role, responsibilities, and requirements..."
                            ></textarea>
                        </div>

                        <div className="pt-4 border-t border-[var(--color-border)] flex justify-end">
                            <Button variant="primary">Publish Job Posting</Button>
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
                    <h1 className="text-2xl font-bold text-[var(--color-primary)]">My Postings</h1>
                    <p className="text-[var(--color-secondary)] mt-1">Manage jobs and track applicant counts.</p>
                </div>
                <Button variant="primary" onClick={() => setIsPosting(true)}>Post New Job</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {activeJobs.map(job => (
                    <Card key={job.id} className="flex flex-col hover:border-[var(--color-accent)] transition-all">
                        <CardContent className="p-6 flex-1 flex flex-col">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-xl font-bold text-[var(--color-primary)]">{job.role}</h3>
                                <Badge variant="success">{job.status}</Badge>
                            </div>
                            <p className="text-sm text-gray-500 mb-4">{job.type}</p>

                            <div className="grid grid-cols-2 gap-4 mb-6 mt-auto border-t border-[var(--color-border)] pt-4">
                                <div>
                                    <p className="text-xs text-gray-400 font-medium">Applicants</p>
                                    <p className="font-bold text-lg text-[var(--color-primary)]">{job.applicants}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 font-medium">Deadline</p>
                                    <p className="font-semibold text-sm text-[var(--color-secondary)] mt-1">{job.deadline}</p>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <Button variant="outline" className="flex-1 text-sm">Edit</Button>
                                <Button variant="primary" className="flex-1 text-sm gap-1">View Applicants</Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
