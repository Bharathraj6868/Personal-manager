'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../../../lib/axios';
import Navbar from '../../../components/Navbar';

export default function CreateBookmark() {
  const [formData, setFormData] = useState({ url: '', title: '', description: '', tags: '' });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Convert tags string to array
    const tagsArray = formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag !== '');

    try {
      await api.post('/bookmarks', { 
        url: formData.url, 
        title: formData.title, // Optional: Backend auto-fetches if empty
        description: formData.description, 
        tags: tagsArray 
      });
      router.push('/bookmarks');
    } catch (err) {
      alert('Error saving bookmark: ' + (err.response?.data?.message || 'Server Error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Add New Bookmark</h1>
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow space-y-4">
          
          <div>
            <label className="block text-gray-700 font-bold mb-2">URL <span className="text-red-500">*</span></label>
            <input
              type="url"
              placeholder="https://example.com"
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
              value={formData.url}
              onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-2">Title (Optional)</label>
            <input
              type="text"
              placeholder="Leave empty to auto-fetch from website"
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
            <p className="text-xs text-gray-500 mt-1">If left empty, the server will try to fetch the title automatically.</p>
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-2">Description</label>
            <textarea
              rows="3"
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-gray-700 font-bold mb-2">Tags (comma separated)</label>
            <input
              type="text"
              placeholder="e.g., dev, reference"
              className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition disabled:bg-gray-400"
          >
            {loading ? 'Saving...' : 'Save Bookmark'}
          </button>
        </form>
      </div>
    </>
  );
}