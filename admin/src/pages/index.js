// file: pages/admin/index.js

// 🛑 REMOVE THIS LINE: 'use client'

import { useEffect } from 'react';
import { useRouter } from 'next/router';
import useAuthStore from '@/context/authStore'; // Ensure '@/context/authStore' is correct

export default function HomePage() {
    const router = useRouter();
    const user = useAuthStore((state) => state.user);
    const accessToken = useAuthStore((state) => state.accessToken);

    useEffect(() => {
        if (user && accessToken) {
            router.push('/admin/dashboard');
        } else {
            router.push('/admin/login');
        }
    }, [user, accessToken, router]);

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="text-center">
                <h1 className="text-2xl font-bold">Loading...</h1>
            </div>
        </div>
    );
}