const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  type: { type: String, enum: ['Read', 'Video'], required: true },
  description: { type: String },
  body: { type: String }, // Bisa berisi teks artikel atau URL video
  thumbnail: { type: String },
  author: { type: String }, // Nama user yang upload
}, { timestamps: true });

module.exports = mongoose.model('Content', contentSchema);