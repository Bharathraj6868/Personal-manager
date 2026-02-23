const noteService = require('../services/note.service');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/asyncHandler');

class NoteController {
  create = asyncHandler(async (req, res) => {
    const note = await noteService.createNote(req.user.id, req.body);
    res.status(201).json(new ApiResponse(201, note, "Note created"));
  });

  getAll = asyncHandler(async (req, res) => {
    const result = await noteService.getNotes(req.user.id, req.query);
    res.status(200).json(new ApiResponse(200, result));
  });

  getById = asyncHandler(async (req, res) => {
    const note = await noteService.getNoteById(req.user.id, req.params.id);
    res.status(200).json(new ApiResponse(200, note));
  });

  update = asyncHandler(async (req, res) => {
    const note = await noteService.updateNote(req.user.id, req.params.id, req.body);
    res.status(200).json(new ApiResponse(200, note, "Note updated"));
  });

  delete = asyncHandler(async (req, res) => {
    await noteService.deleteNote(req.user.id, req.params.id);
    res.status(200).json(new ApiResponse(200, {}, "Note deleted"));
  });
}

module.exports = new NoteController();