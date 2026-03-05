import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Building2, TrendingUp, Users, Award, ArrowRight, MapPin, Calendar, Star } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

/* ── DATA ─────────────────────────────────────────── */
const stats = [
    { id: 1, label: 'Total Companies', value: '150+', icon: Building2 },
    { id: 2, label: 'Highest Package', value: '45 LPA', icon: TrendingUp },
    { id: 3, label: 'Average Package', value: '12.5 LPA', icon: Award },
    { id: 4, label: 'Students Placed', value: '95%', icon: Users },
];

const recruiters = [
    'Google', 'Microsoft', 'Amazon', 'Infosys',
    'TCS', 'Wipro', 'Goldman Sachs', 'Deloitte',
];

const drives = [
    { id: 1, company: 'TechCorp', role: 'Software Engineer', eligibility: '7.5+ CGPA', date: 'Oct 15' },
    { id: 2, company: 'GlobalSystems', role: 'Data Analyst', eligibility: '7.0+ CGPA', date: 'Oct 18' },
    { id: 3, company: 'FinanceHub', role: 'Financial Analyst', eligibility: '8.0+ CGPA', date: 'Oct 22' },
];

const sectors = [
    { name: 'IT / Software', value: 45 },
    { name: 'Finance', value: 20 },
    { name: 'Core Engg.', value: 15 },
    { name: 'Consulting', value: 12 },
    { name: 'Others', value: 8 },
];
const PIE_COLORS = ['#C9A84C', '#0B1527', '#1B3A6B', '#E6C97A', '#64748B'];

const stories = [
    { id: 1, name: 'Priya Sharma', role: 'SDE @ Google', quote: 'The portal made the entire placement process seamless. I could track every stage easily.', pkg: '42 LPA' },
    { id: 2, name: 'Rahul Nair', role: 'Data Scientist @ Morgan Stanley', quote: 'From application to offer letter, everything was transparent and well-organized.', pkg: '38 LPA' },
];

/* ── FADE-UP ANIMATION ────────────────────────────── */
const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay },
});

/* ── PAGE ─────────────────────────────────────────── */
export function LandingPage() {
    return (
        <div className="flex flex-col">

            {/* ━━━ HERO ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
            <section
                className="relative overflow-hidden py-28 px-6"
                style={{ background: 'linear-gradient(135deg, #0B1527 0%, #112240 60%, #0B1527 100%)' }}
            >
                {/* Decorative gold ring */}
                <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-10"
                    style={{ background: 'radial-gradient(circle, #C9A84C 0%, transparent 70%)' }} />
                <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full opacity-8"
                    style={{ background: 'radial-gradient(circle, #C9A84C 0%, transparent 70%)' }} />

                <div className="relative max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                        {/* LEFT */}
                        <div className="space-y-8">
                            <motion.div {...fadeUp(0)}>
                                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest"
                                    style={{ backgroundColor: 'rgba(201,168,76,0.15)', color: '#C9A84C', border: '1px solid rgba(201,168,76,0.3)' }}>
                                    <Star size={12} /> Official Placement Portal
                                </span>
                            </motion.div>

                            <motion.h1 {...fadeUp(0.1)}
                                className="text-5xl md:text-6xl font-extrabold text-white leading-tight"
                            >
                                Launch Your Career<br />
                                <span style={{ color: '#C9A84C' }}>The Right Way</span>
                            </motion.h1>

                            <motion.p {...fadeUp(0.2)}
                                className="text-lg text-gray-300 max-w-lg leading-relaxed"
                            >
                                Connecting exceptional students with industry-leading organisations. One unified platform for Students, Recruiters & Placement Admin.
                            </motion.p>

                            <motion.div {...fadeUp(0.3)} className="flex flex-wrap gap-4">
                                <Link to="/login">
                                    <Button variant="gold" size="xl">
                                        Student Login <ArrowRight size={18} />
                                    </Button>
                                </Link>
                                <Link to="/login">
                                    <Button variant="outline" size="xl">
                                        Recruiter Portal
                                    </Button>
                                </Link>
                            </motion.div>
                        </div>

                        {/* RIGHT — Stats Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            {stats.map((s, i) => {
                                const Icon = s.icon;
                                return (
                                    <motion.div
                                        key={s.id}
                                        {...fadeUp(0.2 + i * 0.1)}
                                        className="p-6 rounded-2xl flex flex-col gap-4"
                                        style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(201,168,76,0.2)' }}
                                    >
                                        <div className="w-10 h-10 rounded-lg flex items-center justify-center"
                                            style={{ backgroundColor: 'rgba(201,168,76,0.15)' }}>
                                            <Icon size={20} style={{ color: '#C9A84C' }} />
                                        </div>
                                        <div>
                                            <p className="text-3xl font-extrabold text-white">{s.value}</p>
                                            <p className="text-sm text-gray-400 mt-1 font-medium">{s.label}</p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* ━━━ TOP RECRUITERS ━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
            <section id="top-recruiters" className="py-20 px-6 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-extrabold text-[var(--color-primary)]">Trusted by Industry Leaders</h2>
                        <p className="text-gray-500 mt-3 text-lg">150+ companies recruit from our campus every year</p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-6">
                        {recruiters.map((name) => (
                            <div
                                key={name}
                                className="w-44 h-20 rounded-xl flex items-center justify-center font-bold text-[var(--color-primary)] text-base border-2 transition-all duration-200 hover:border-[var(--color-gold)] hover:shadow-lg hover:shadow-yellow-100 cursor-default"
                                style={{ borderColor: 'var(--color-border)', backgroundColor: '#FAFAFA' }}
                            >
                                {name}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ━━━ STATS + DRIVES ━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
            <section id="statistics" className="py-20 px-6" style={{ backgroundColor: 'var(--color-bg)' }}>
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* Sector Chart */}
                    <div>
                        <h2 className="text-3xl font-extrabold text-[var(--color-primary)] mb-8">Placement by Sector</h2>
                        <Card className="h-80">
                            <CardContent className="h-full p-4">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie data={sectors} cx="45%" cy="50%" innerRadius={70} outerRadius={110} paddingAngle={4} dataKey="value">
                                            {sectors.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                                        </Pie>
                                        <Tooltip />
                                        <Legend iconType="circle" />
                                    </PieChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Upcoming Drives */}
                    <div id="upcoming-drives">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-3xl font-extrabold text-[var(--color-primary)]">Upcoming Drives</h2>
                            <Link to="/login" className="flex items-center gap-1.5 text-sm font-semibold text-[var(--color-gold)] hover:underline">
                                View All <ArrowRight size={16} />
                            </Link>
                        </div>
                        <div className="space-y-4">
                            {drives.map((d) => (
                                <Card key={d.id} className="group hover:border-[var(--color-gold)] hover:shadow-md transition-all duration-200">
                                    <CardContent className="p-5 flex items-center justify-between">
                                        <div className="space-y-1.5">
                                            <h3 className="font-bold text-xl text-[var(--color-primary)] group-hover:text-[var(--color-gold)] transition-colors">{d.company}</h3>
                                            <p className="text-sm font-medium text-gray-600">{d.role}</p>
                                            <Badge variant="default">Min. {d.eligibility}</Badge>
                                        </div>
                                        <div className="text-right space-y-3">
                                            <div className="flex items-center gap-1.5 text-sm font-semibold justify-end" style={{ color: '#C9A84C' }}>
                                                <Calendar size={14} /> {d.date}
                                            </div>
                                            <Button variant="outline" size="sm">Details</Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ━━━ SUCCESS STORIES ━━━━━━━━━━━━━━━━━━━━━━━━━ */}
            <section id="success-stories" className="py-20 px-6" style={{ backgroundColor: 'var(--color-primary)' }}>
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl font-extrabold text-white text-center mb-12">
                        Success <span style={{ color: '#C9A84C' }}>Stories</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {stories.map((s) => (
                            <div
                                key={s.id}
                                className="rounded-2xl p-8 space-y-6"
                                style={{ backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(201,168,76,0.2)' }}
                            >
                                <p className="text-gray-300 text-base leading-relaxed italic">"{s.quote}"</p>
                                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                                    <div>
                                        <p className="text-white font-bold text-lg">{s.name}</p>
                                        <p style={{ color: '#C9A84C' }} className="text-sm font-medium">{s.role}</p>
                                    </div>
                                    <div
                                        className="px-4 py-2 rounded-xl text-lg font-extrabold"
                                        style={{ backgroundColor: 'rgba(201,168,76,0.15)', color: '#E6C97A' }}
                                    >
                                        {s.pkg}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

        </div>
    );
}
