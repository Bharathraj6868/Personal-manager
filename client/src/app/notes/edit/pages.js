'use client';
import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import api from '../../../lib/axios';
import Navbar from '../../../components/Navbar';

export default function EditNote() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get('id'); // Get ID from URL query

  const [formData, setFormData] = useState({ title: '', content: '', tags: '' });

  // Fetch existing note data
  useEffect(() => {
    if (id) {
      const fetchNote = async () => {
        try {
          const res = await api.get(`/notes/${id}`);
          const note = res.data.data;
          setFormData({
            title: note.title,
            content: note.content,
            tags: note.tags.join(', ') // Convert array back to string for input
          });
        } catch (err) {
          alert('Failed to load note');
          router.push('/notes');
        }
      };
      fetchNote();
    }
  }, [id, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const tagsArray = formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag);

    try {
      await api.put(`/notes/${id}`, { 
        ...formData, 
        tags: tagsArray 
      });
      router.push('/notes');
    } catch (err) {
      alert('Error updating note');
    }
  };

  return (
    <>
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Edit Note</h1>
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow space-y-4">
          <div>
            <label className="block text-gray-700 font-bold mb-2">Title</label>
            <input
              type="text"
              className="w-full p-2 border rounded"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-bold mb-2">Content</label>
            <textarea
              rows="5"
              className="w-full p-2 border rounded"
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-bold mb-2">Tags</label>
            <input
              type="text"
              className="w-full p-2 border rounded"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            />
          </div>
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
            Update Note
          </button>
        </form>
      </div>
    </>
  );
}