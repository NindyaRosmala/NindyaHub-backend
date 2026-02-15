const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

// 1. Load Environment Variables paling atas
dotenv.config();

// 2. Inisialisasi App
const app = express();

// 3. Import Routes
const authRoutes = require('../routes/authRoutes');
const contentRoutes = require('../routes/contentRoutes'); // Jangan lupa yang ini juga

// 4. Middleware
app.use(cors());
app.use(express.json()); // Cukup tulis sekali saja di sini

// 5. Gunakan Routes
app.use('/api/auth', authRoutes);
app.use('/api/contents', contentRoutes);

// 6. Test route
app.get("/", (req, res) => {
  res.send("API NindyaHub is running...");
});

// 7. Connect to MongoDB & Start Server
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => console.log("Database Connection Error:", err));