import React, { useState } from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Search, Filter, MapPin, Building2, Briefcase } from 'lucide-react';

const mockJobs = [
    { id: 1, company: 'TechCorp', role: 'Frontend Engineer', type: 'Full-time', location: 'Bangalore', package: '18 LPA', ctc: 18, cgpa: 7.5, tags: ['React', 'TS'] },
    { id: 2, company: 'GlobalSystems', role: 'Backend Engineer', type: 'Full-time', location: 'Hyderabad', package: '20 LPA', ctc: 20, cgpa: 8.0, tags: ['Java', 'Spring'] },
    { id: 3, company: 'InnovateInc', role: 'Software Intern', type: 'Internship', location: 'Remote', package: '50k/month', ctc: 6, cgpa: 7.0, tags: ['Python'] },
    { id: 4, company: 'FinanceHub', role: 'Data Analyst', type: 'Full-time', location: 'Mumbai', package: '15 LPA', ctc: 15, cgpa: 7.5, tags: ['SQL', 'Python'] },
];

export function StudentJobs() {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('All');

    const filteredJobs = mockJobs.filter(job => {
        const matchesSearch = job.role.toLowerCase().includes(searchTerm.toLowerCase()) || job.company.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = filterType === 'All' || job.type === filterType;
        return matchesSearch && matchesType;
    });

    return (
        <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-lg border border-[var(--color-border)] shadow-sm">
                <div className="flex-1 w-full relative">
                    <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                    <Input
                        className="pl-10"
                        placeholder="Search roles or companies..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <select
                        className="h-10 px-3 rounded-md border border-[var(--color-border)] bg-white text-sm focus:ring-[var(--color-accent)] focus:border-transparent outline-none"
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                    >
                        <option value="All">All Types</option>
                        <option value="Full-time">Full-time</option>
                        <option value="Internship">Internship</option>
                    </select>
                    <Button variant="outline" className="gap-2"><Filter size={18} /> Filters</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredJobs.map((job) => (
                    <Card key={job.id} className="flex flex-col hover:border-[var(--color-accent)] hover:shadow-md transition-all">
                        <CardContent className="p-6 flex-1 flex flex-col">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center font-bold text-[var(--color-primary)] text-xl border border-[var(--color-border)]">
                                    {job.company.charAt(0)}
                                </div>
                                <Badge variant={job.type === 'Internship' ? 'warning' : 'success'}>{job.type}</Badge>
                            </div>

                            <h3 className="text-xl font-bold text-[var(--color-primary)] mb-1">{job.role}</h3>
                            <div className="flex items-center gap-2 text-[var(--color-secondary)] mb-4">
                                <Building2 size={16} />
                                <span className="text-sm font-medium">{job.company}</span>
                            </div>

                            <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-sm text-gray-600 mb-6 flex-1">
                                <div className="flex items-center gap-2">
                                    <MapPin size={16} className="text-gray-400" /> {job.location}
                                </div>
                                <div className="flex items-center gap-2 font-semibold text-[var(--color-success)]">
                                    <Briefcase size={16} /> {job.package}
                                </div>
                                <div className="col-span-2 flex items-center gap-2">
                                    <span className="text-gray-400">Req. CGPA:</span> <span className="font-medium text-[var(--color-primary)]">{job.cgpa}+</span>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {job.tags.map(tag => (
                                    <Badge key={tag} variant="default" className="bg-gray-100 text-gray-600 font-medium">{tag}</Badge>
                                ))}
                            </div>

                            <Button variant="primary" className="w-full mt-auto">View & Apply</Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
