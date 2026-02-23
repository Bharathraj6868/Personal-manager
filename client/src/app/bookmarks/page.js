'use client';
import { useEffect, useState } from 'react';
import api from '../../lib/axios';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';
import Navbar from '../../components/Navbar';
import Link from 'next/link';

export default function BookmarksPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [bookmarks, setBookmarks] = useState([]);

  useEffect(() => {
    if (!loading && !user) router.push('/login');
  }, [user, loading]);

  useEffect(() => {
    if (user) fetchBookmarks();
  }, [user]);

  const fetchBookmarks = async () => {
    try {
      const res = await api.get('/bookmarks');
      setBookmarks(res.data.data.bookmarks);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteBookmark = async (id) => {
    if (confirm('Are you sure you want to delete this bookmark?')) {
      await api.delete(`/bookmarks/${id}`);
      fetchBookmarks();
    }
  };

  if (loading) return null;

  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">My Bookmarks</h1>
          {/* ADDED: Link to create page */}
          <Link href="/bookmarks/create" className="bg-green-600 text-white px-4 py-2 rounded shadow hover:bg-green-700 transition">
            + New Bookmark
          </Link>
        </div>

        {bookmarks.length === 0 ? (
          <div className="text-center py-10 bg-white rounded-lg shadow">
            <p className="text-gray-500">No bookmarks found. Click "+ New Bookmark" to add one.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {bookmarks.map(bm => (
              <div key={bm._id} className="bg-white p-6 rounded shadow border-l-4 border-green-500 relative">
                <div className="absolute top-2 right-2">
                  <button onClick={() => deleteBookmark(bm._id)} className="text-red-500 text-xs hover:underline">Delete</button>
                </div>
                <a href={bm.url} target="_blank" rel="noreferrer" className="text-lg font-semibold text-blue-600 hover:underline block mb-1">
                  {bm.title}
                </a>
                <p className="text-gray-400 text-xs truncate mb-2">{bm.url}</p>
                <p className="text-gray-600 text-sm mb-2">{bm.description}</p>
                <div className="flex gap-2 flex-wrap">
                  {bm.tags?.map((tag, idx) => (
                    <span key={idx} className="bg-gray-100 text-gray-600 px-2 py-1 text-xs rounded">#{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}