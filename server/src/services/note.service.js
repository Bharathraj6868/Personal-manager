const Note = require('../models/Note');
const ApiError = require('../utils/ApiError');

class NoteService {
  async createNote(userId, noteData) {
    const note = await Note.create({ ...noteData, user: userId });
    return note;
  }

  async getNotes(userId, query) {
    const { q, tags, page = 1, limit = 10 } = query;
    const filter = { user: userId };

    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { content: { $regex: q, $options: 'i' } }
      ];
    }

    if (tags) {
      filter.tags = { $in: tags.split(',') };
    }

    const notes = await Note.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Note.countDocuments(filter);
    return { notes, total, page, pages: Math.ceil(total / limit) };
  }

  async getNoteById(userId, noteId) {
    const note = await Note.findOne({ _id: noteId, user: userId });
    if (!note) throw new ApiError(404, 'Note not found');
    return note;
  }

  async updateNote(userId, noteId, updateData) {
    let note = await Note.findOne({ _id: noteId, user: userId });
    if (!note) throw new ApiError(404, 'Note not found or unauthorized');
    
    Object.assign(note, updateData);
    await note.save();
    return note;
  }

  async deleteNote(userId, noteId) {
    const note = await Note.findOneAndDelete({ _id: noteId, user: userId });
    if (!note) throw new ApiError(404, 'Note not found or unauthorized');
    return note;
  }
}

module.exports = new NoteService();