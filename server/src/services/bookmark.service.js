const Bookmark = require('../models/Bookmark');
const ApiError = require('../utils/ApiError');
const axios = require('axios');

class BookmarkService {
  // Helper: Auto-fetch title
  async fetchMetadata(url) {
    try {
      const response = await axios.get(url, { timeout: 5000 });
      const html = response.data;
      const titleMatch = html.match(/<title>(.*?)<\/title>/i);
      return titleMatch ? titleMatch[1].trim() : 'Untitled';
    } catch (error) {
      return 'Untitled';
    }
  }

  async createBookmark(userId, bookmarkData) {
    const { url, title, description, tags } = bookmarkData;
    
    let finalTitle = title;
    if (!finalTitle) {
      finalTitle = await this.fetchMetadata(url);
    }

    const bookmark = await Bookmark.create({
      user: userId,
      url,
      title: finalTitle,
      description,
      tags
    });
    return bookmark;
  }

  async getBookmarks(userId, query) {
    const { q, tags, page = 1, limit = 10 } = query;
    const filter = { user: userId };

    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } }
      ];
    }

    if (tags) filter.tags = { $in: tags.split(',') };

    const bookmarks = await Bookmark.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Bookmark.countDocuments(filter);
    return { bookmarks, total, page, pages: Math.ceil(total / limit) };
  }

  async updateBookmark(userId, bookmarkId, updateData) {
    let bookmark = await Bookmark.findOne({ _id: bookmarkId, user: userId });
    if (!bookmark) throw new ApiError(404, 'Bookmark not found');
    
    Object.assign(bookmark, updateData);
    await bookmark.save();
    return bookmark;
  }

  async deleteBookmark(userId, bookmarkId) {
    const bookmark = await Bookmark.findOneAndDelete({ _id: bookmarkId, user: userId });
    if (!bookmark) throw new ApiError(404, 'Bookmark not found');
    return bookmark;
  }
}

module.exports = new BookmarkService();