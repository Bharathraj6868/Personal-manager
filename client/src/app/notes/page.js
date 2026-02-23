'use client';
import { useEffect, useState } from 'react';
import api from '../../lib/axios';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';
import Navbar from '../../components/Navbar';
import NoteCard from '../../components/NoteCard';
import Link from 'next/link'; // Import Link

export default function NotesPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (!loading && !user) router.push('/login');
  }, [user, loading]);

  const fetchNotes = async () => {
    try {
      const res = await api.get(`/notes?q=${search}`);
      setNotes(res.data.data.notes);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (user) fetchNotes();
  }, [search, user]);

  const deleteNote = async (id) => {
    if (confirm('Are you sure?')) {
      await api.delete(`/notes/${id}`);
      fetchNotes();
    }
  };

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <>
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">My Notes</h1>
          
          {/* CHANGED: Wrapped button in Link */}
          <Link href="/notes/create" className="bg-indigo-600 text-white px-4 py-2 rounded shadow hover:bg-indigo-700 transition">
            + New Note
          </Link>
        </div>

        <input
          type="text"
          placeholder="Search notes..."
          className="w-full p-3 mb-6 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {notes.map(note => <NoteCard key={note._id} note={note} onDelete={deleteNote} />)}
        </div>
      </div>
    </>
  );
}