const User = require('../models/User');
// Tips: Nanti install bcrypt buat hash password ya!

exports.signUp = async (req, res) => {
  try {
    const newUser = new User(req.body);
    await newUser.save();
    res.status(201).json({ message: "Akun berhasil dibuat" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    // Logika cek username & password di sini
    res.status(200).json({ message: "Login Berhasil" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};