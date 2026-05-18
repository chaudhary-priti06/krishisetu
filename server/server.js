const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

/* ---------------- Middleware ---------------- */

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));

/* ---------------- MongoDB Connection ---------------- */

mongoose
  .connect(
    process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/krishisetu'
  )
  .then(() => {
    console.log('✅ MongoDB Connected');
  })
  .catch((err) => {
    console.log('❌ MongoDB Connection Error:', err.message);
  });

/* ---------------- Routes ---------------- */

app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'KrishiSetu API Running 🚀'
  });
});

app.use('/api/auth', require('./routes/auth'));

app.use('/api/products', require('./routes/products'));

app.use('/api/weather', require('./routes/weather'));

app.use('/api/farmers', require('./routes/farmers'));

app.use('/api/admin', require('./routes/admin'));

/* ---------------- 404 Handler ---------------- */

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

/* ---------------- Server ---------------- */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 KrishiSetu Server running on port ${PORT}`);
});
