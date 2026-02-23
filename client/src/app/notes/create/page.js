'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../../../lib/axios';          // CHANGED: 3 levels up
import Navbar from '../../../components/Navbar'; // CHANGED: 3 levels up

export default function CreateNote() {
  const [formData, setFormData] = useState({ title: '', content: '', tags: '' });
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Convert comma-separated tags string to an array
    const tagsArray = formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag !== '');

    try {
      await api.post('/notes', { 
        title: formData.title, 
        content: formData.content, 
        tags: tagsArray 
      });
      router.push('/notes'); // Redirect back to notes list
    } catch (err) {
      alert('Error creating note: ' + (err.response?.data?.message || 'Server Error'));
    }
  };

  return (
    <>
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Create New Note</h1>
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow space-y-4">
          
          <div>
            <label className="block text-gray-700 font-bold mb-2">Title</label>
            <input
              type="text"
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-2">Content</label>
            <textarea
              rows="5"
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-2">Tags (comma separated)</label>
            <input
              type="text"
              placeholder="e.g., work, urgent"
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            />
          </div>

          <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 transition">
            Save Note
          </button>
        </form>
      </div>
    </>
  );
}