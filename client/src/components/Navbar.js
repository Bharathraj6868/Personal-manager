'use client'; // Ensure this is a client component
import Link from 'next/link';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 mb-4">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/">
          <h1 className="text-xl font-bold text-indigo-600 cursor-pointer">NotesMarks</h1>
        </Link>
        <div className="flex gap-6 items-center">
          {user ? (
            <>
              <Link href="/notes" className="text-gray-700 hover:text-indigo-600 transition">
                Notes
              </Link>
              <Link href="/bookmarks" className="text-gray-700 hover:text-indigo-600 transition">
                Bookmarks
              </Link>
              <button 
                onClick={logout} 
                className="bg-red-500 text-white px-4 py-1 rounded text-sm hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-gray-700 hover:text-indigo-600 transition">
                Login
              </Link>
              <Link href="/register" className="bg-indigo-600 text-white px-4 py-1 rounded text-sm hover:bg-indigo-700 transition">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}