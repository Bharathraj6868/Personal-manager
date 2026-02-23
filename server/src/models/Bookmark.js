const mongoose = require('mongoose');

const bookmarkSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  url: { type: String, required: true },
  title: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  tags: [{ type: String, trim: true }],
  isFavorite: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Bookmark', bookmarkSchema);