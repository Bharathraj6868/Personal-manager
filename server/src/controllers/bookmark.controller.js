const bookmarkService = require('../services/bookmark.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

class BookmarkController {
  create = asyncHandler(async (req, res) => {
    const bookmark = await bookmarkService.createBookmark(req.user.id, req.body);
    res.status(201).json(new ApiResponse(201, bookmark, "Bookmark saved"));
  });

  getAll = asyncHandler(async (req, res) => {
    const result = await bookmarkService.getBookmarks(req.user.id, req.query);
    res.status(200).json(new ApiResponse(200, result));
  });

  update = asyncHandler(async (req, res) => {
    const bookmark = await bookmarkService.updateBookmark(req.user.id, req.params.id, req.body);
    res.status(200).json(new ApiResponse(200, bookmark, "Bookmark updated"));
  });

  delete = asyncHandler(async (req, res) => {
    await bookmarkService.deleteBookmark(req.user.id, req.params.id);
    res.status(200).json(new ApiResponse(200, {}, "Bookmark deleted"));
  });
}

module.exports = new BookmarkController();