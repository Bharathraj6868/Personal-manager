const Joi = require('joi');

const createNoteSchema = Joi.object({
  title: Joi.string().min(3).max(100).required(),
  content: Joi.string().min(1).required(),
  tags: Joi.array().items(Joi.string()).optional(),
  isFavorite: Joi.boolean().optional()
});

const updateNoteSchema = Joi.object({
  title: Joi.string().min(3).max(100).optional(),
  content: Joi.string().min(1).optional(),
  tags: Joi.array().items(Joi.string()).optional(),
  isFavorite: Joi.boolean().optional()
});

module.exports = { createNoteSchema, updateNoteSchema };