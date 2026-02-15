const Content = require('../models/Content');

// 1. Ambil semua konten (untuk Main Page Grid 2x4)
exports.getAllContents = async (req, res) => {
  try {
    const contents = await Content.find().sort({ createdAt: -1 });
    res.status(200).json(contents);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 2. Ambil detail satu konten (untuk Detail Content Page)
exports.getContentById = async (req, res) => {
  try {
    const content = await Content.findById(req.params.id);
    res.status(200).json(content);
  } catch (err) {
    res.status(404).json({ message: "Konten tidak ditemukan" });
  }
};

// 3. Simpan konten baru (dari Upload Page)
exports.createContent = async (req, res) => {
  try {
    const newContent = new Content(req.body);
    const savedContent = await newContent.save();
    res.status(201).json(savedContent);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};