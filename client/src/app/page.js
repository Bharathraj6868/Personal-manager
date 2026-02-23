'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/navigation';

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // If user is logged in, redirect them to notes page
    if (!loading && user) {
      router.push('/notes');
    }
  }, [user, loading, router]);

  // Show loading or landing page for guests
  if (loading || user) return null; 

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
      <h1 className="text-5xl font-extrabold text-indigo-600 mb-4">Personal Manager</h1>
      <p className="text-xl text-gray-600 mb-8 max-w-lg">
        Your secure space to organize notes and manage bookmarks efficiently.
      </p>
      <div className="flex gap-4">
        <Link href="/login" className="bg-indigo-600 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-indigo-700 transition shadow-lg">
          Login
        </Link>
        <Link href="/register" className="border-2 border-indigo-600 text-indigo-600 px-8 py-3 rounded-lg text-lg font-medium hover:bg-indigo-50 transition">
          Register
        </Link>
      </div>
    </div>
  );
}