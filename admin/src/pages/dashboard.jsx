'use client';

import { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import Topbar from '@/components/Topbar';
import ProtectedRoute from '@/components/ProtectedRoute';

import {
    skillsAPI,
    projectsAPI,
    blogsAPI,
    contactAPI,
    aboutAPI,
    experienceAPI,
    servicesAPI,
    testimonialsAPI
} from '@/lib/api';

// ===================================
// MAIN DASHBOARD COMPONENT
// ===================================

export default function Dashboard() {
    const [stats, setStats] = useState({
        about: 0,
        skills: 0,
        projects: 0,
        blogs: 0,
        experience: 0,
        services: 0,
        testimonials: 0,
        messages: 0,
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const results = await Promise.allSettled([
                    aboutAPI.get(),
                    skillsAPI.getAll(),
                    projectsAPI.getAll(),
                    blogsAPI.getAll(),
                    experienceAPI.getAll(),
                    servicesAPI.getAll(),
                    testimonialsAPI.getAll(),
                    contactAPI.getAll(),
                ]);

                const [
                    aboutRes,
                    skillsRes,
                    projectsRes,
                    blogsRes,
                    experienceRes,
                    servicesRes,
                    testimonialsRes,
                    messagesRes,
                ] = results;

                setStats({
                    about: aboutRes.status === 'fulfilled' && aboutRes.value?.data ? 1 : 0,
                    skills:
                        skillsRes.status === 'fulfilled'
                            ? skillsRes.value.data?.length || 0
                            : 0,
                    projects:
                        projectsRes.status === 'fulfilled'
                            ? projectsRes.value.data?.length || 0
                            : 0,
                    blogs:
                        blogsRes.status === 'fulfilled'
                            ? blogsRes.value.data?.length || 0
                            : 0,
                    experience:
                        experienceRes.status === 'fulfilled'
                            ? experienceRes.value.data?.length || 0
                            : 0,
                    services:
                        servicesRes.status === 'fulfilled'
                            ? servicesRes.value.data?.length || 0
                            : 0,
                    testimonials:
                        testimonialsRes.status === 'fulfilled'
                            ? testimonialsRes.value.data?.length || 0
                            : 0,
                    messages:
                        messagesRes.status === 'fulfilled'
                            ? messagesRes.value.data?.length || 0
                            : 0,
                });
            } catch (err) {
                console.error('Dashboard stats error:', err);
            }
        };

        fetchStats();
    }, []);

    return (
        <ProtectedRoute>
            <div className="flex h-screen">
                <Sidebar />

                <div className="flex-1 flex flex-col">
                    <Topbar />

                    <div className="flex-1 p-8 bg-gray-50 overflow-auto">
                        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

                        {/* ROW 1 */}
                        <div className="grid grid-cols-4 gap-4 mb-6">
                            <StatCard label="Skills" value={stats.skills} color="blue" />
                            <StatCard label="Projects" value={stats.projects} color="green" />
                            <StatCard label="Blogs" value={stats.blogs} color="purple" />
                            <StatCard label="Messages" value={stats.messages} color="red" />
                        </div>

                        {/* ROW 2 */}
                        <div className="grid grid-cols-4 gap-4 mb-6">
                            <StatCard label="About" value={stats.about} color="orange" />
                            <StatCard label="Experience" value={stats.experience} color="yellow" />
                            <StatCard label="Services" value={stats.services} color="indigo" />
                            <StatCard label="Testimonials" value={stats.testimonials} color="pink" />
                        </div>

                        <div className="mt-8 bg-white p-6 rounded shadow">
                            <h2 className="text-xl font-semibold mb-4">Welcome to CMS</h2>
                            <p className="text-gray-600">
                                Dashboard counts update automatically when content is added, edited, or deleted.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
}

// ===================================
// STAT CARD COMPONENT
// ===================================

function StatCard({ label, value, color }) {
    const colorClass = {
        blue: 'bg-blue-100 text-blue-800',
        green: 'bg-green-100 text-green-800',
        purple: 'bg-purple-100 text-purple-800',
        red: 'bg-red-100 text-red-800',
        orange: 'bg-orange-100 text-orange-800',
        yellow: 'bg-yellow-100 text-yellow-800',
        indigo: 'bg-indigo-100 text-indigo-800',
        pink: 'bg-pink-100 text-pink-800',
    };

    return (
        <div className={`p-6 rounded shadow ${colorClass[color]}`}>
            <p className="text-sm font-semibold">{label}</p>
            <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
    );
}
