const Joi = require('joi');

const createBookmarkSchema = Joi.object({
  url: Joi.string().uri().required(),
  title: Joi.string().allow('').optional(), // Optional: auto-fetch
  description: Joi.string().allow('').optional(),
  tags: Joi.array().items(Joi.string()).optional()
});

const updateBookmarkSchema = Joi.object({
  url: Joi.string().uri().optional(),
  title: Joi.string().optional(),
  description: Joi.string().allow('').optional(),
  tags: Joi.array().items(Joi.string()).optional(),
  isFavorite: Joi.boolean().optional()
});

module.exports = { createBookmarkSchema, updateBookmarkSchema };