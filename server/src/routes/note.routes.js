const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const noteController = require('../controllers/note.controller');
const { createNoteSchema, updateNoteSchema } = require('../validations/note.validation');
const validate = require('../middleware/validate');

router.use(auth); // Protect all note routes

router.route('/')
  .post(validate(createNoteSchema), noteController.create)
  .get(noteController.getAll);

router.route('/:id')
  .get(noteController.getById)
  .put(validate(updateNoteSchema), noteController.update)
  .delete(noteController.delete);

module.exports = router;