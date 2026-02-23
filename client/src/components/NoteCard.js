'use client';
import { useRouter } from 'next/navigation';

export default function NoteCard({ note, onDelete }) {
  const router = useRouter();

  const handleEdit = () => {
    router.push(`/notes/edit?id=${note._id}`);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition relative border-l-4 border-indigo-500">
      <div className="absolute top-2 right-2 flex gap-2">
        {/* UPDATED: Added onClick handler */}
        <button onClick={handleEdit} className="text-blue-500 text-xs hover:underline">Edit</button>
        <button onClick={() => onDelete(note._id)} className="text-red-500 text-xs hover:underline">Delete</button>
      </div>
      <h3 className="text-lg font-semibold mb-2">{note.title}</h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-3">{note.content}</p>
      <div className="flex gap-2 flex-wrap">
        {note.tags?.map((tag, idx) => (
          <span key={idx} className="bg-gray-100 text-gray-700 px-2 py-1 text-xs rounded">#{tag}</span>
        ))}
      </div>
    </div>
  );
}