import React, { useState } from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';

export function StudentProfile() {
    const [profile, setProfile] = useState({
        firstName: 'Student',
        lastName: 'User',
        email: 'student@college.edu',
        phone: '+91 9876543210',
        branch: 'Computer Science',
        cgpa: '8.5',
        skills: 'React, Node.js, Python, C++',
        github: 'https://github.com/student',
        linkedin: 'https://linkedin.com/in/student',
    });

    const handleChange = (e) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-[var(--color-border)]">
                <h1 className="text-2xl font-bold text-[var(--color-primary)]">My Profile</h1>
                <Button variant="primary">Save Changes</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1 space-y-6">
                    <Card>
                        <CardContent className="p-6 flex flex-col items-center">
                            <div className="w-32 h-32 rounded-full bg-gray-200 mb-4 flex items-center justify-center text-4xl text-gray-400 border-4 border-white shadow-md">
                                S
                            </div>
                            <h2 className="text-xl font-bold text-[var(--color-primary)]">{profile.firstName} {profile.lastName}</h2>
                            <p className="text-[var(--color-secondary)]">{profile.branch}</p>

                            <div className="mt-6 w-full pt-6 border-t border-[var(--color-border)]">
                                <p className="font-semibold text-sm mb-2 text-[var(--color-primary)]">Resume</p>
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-[var(--color-accent)] transition-colors cursor-pointer bg-gray-50">
                                    <p className="text-sm text-gray-500 font-medium">Click to upload or drag and drop</p>
                                    <p className="text-xs text-gray-400 mt-1">PDF max 5MB</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="md:col-span-2">
                    <Card>
                        <CardContent className="p-6 space-y-6">
                            <div>
                                <h3 className="font-bold text-lg text-[var(--color-primary)] mb-4">Personal Details</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Input label="First Name" name="firstName" value={profile.firstName} onChange={handleChange} />
                                    <Input label="Last Name" name="lastName" value={profile.lastName} onChange={handleChange} />
                                    <Input label="Email Address" name="email" type="email" value={profile.email} onChange={handleChange} disabled />
                                    <Input label="Phone Number" name="phone" value={profile.phone} onChange={handleChange} />
                                </div>
                            </div>

                            <div className="pt-6 border-t border-[var(--color-border)]">
                                <h3 className="font-bold text-lg text-[var(--color-primary)] mb-4">Academic Details</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Input label="Branch" name="branch" value={profile.branch} onChange={handleChange} disabled />
                                    <Input label="CGPA" name="cgpa" value={profile.cgpa} onChange={handleChange} disabled />
                                </div>
                            </div>

                            <div className="pt-6 border-t border-[var(--color-border)]">
                                <h3 className="font-bold text-lg text-[var(--color-primary)] mb-4">Professional Details</h3>
                                <div className="space-y-4">
                                    <Input label="Skills (comma separated)" name="skills" value={profile.skills} onChange={handleChange} />
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input label="GitHub URL" name="github" value={profile.github} onChange={handleChange} />
                                        <Input label="LinkedIn URL" name="linkedin" value={profile.linkedin} onChange={handleChange} />
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
