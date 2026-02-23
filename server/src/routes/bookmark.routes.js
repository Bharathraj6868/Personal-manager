const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const bookmarkController = require('../controllers/bookmark.controller');
const { createBookmarkSchema, updateBookmarkSchema } = require('../validations/bookmark.validation');
const validate = require('../middleware/validate');

router.use(auth);

router.route('/')
  .post(validate(createBookmarkSchema), bookmarkController.create)
  .get(bookmarkController.getAll);

router.route('/:id')
  .put(validate(updateBookmarkSchema), bookmarkController.update)
  .delete(bookmarkController.delete);

module.exports = router;