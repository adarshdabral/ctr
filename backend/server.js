const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const db = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const stationRoutes = require('./routes/stationRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const recyclerRoutes = require('./routes/recyclerRoutes');
const adminRoutes = require("./routes/adminRoutes");


const app = express();

/* ----------------------- MIDDLEWARE ----------------------- */

// CORS
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true
}));

// Body parser
app.use(express.json());

// Rate limiter (for auth)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20
});

/* ----------------------- ROUTES ----------------------- */

app.get('/api/health', (req, res) => {
  res.status(200).json({ message: 'Server is running' });
});

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/stations', stationRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/recyclers', recyclerRoutes);
app.use("/api/admin", adminRoutes);
/* ----------------------- ERROR HANDLER ----------------------- */

app.use((err, req, res, next) => {
  console.error('[ERROR]', err);
  res.status(err.statusCode || 500).json({
    message: err.message || 'Internal server error'
  });
});

/* ----------------------- DATABASE SETUP ----------------------- */

const createTables = async () => {
  // USERS
  await db.execute(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  latitude DECIMAL(10,7) NULL,
  longitude DECIMAL(10,7) NULL,
      password VARCHAR(255) NOT NULL,
      role ENUM('user', 'recycler', 'admin') NOT NULL DEFAULT 'user',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // STATIONS
  await db.execute(`
    CREATE TABLE IF NOT EXISTS stations (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      latitude DECIMAL(10, 7) NOT NULL,
      longitude DECIMAL(10, 7) NOT NULL,
      address VARCHAR(255) NOT NULL,
      capacity INT NOT NULL DEFAULT 0
    )
  `);

  // BOOKINGS
  await db.execute(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      station_id INT NULL,
      recycler_id INT NULL,
      status ENUM('pending', 'accepted', 'completed') NOT NULL DEFAULT 'pending',
      pickup_date DATETIME NOT NULL,
      latitude DECIMAL(10, 7) NOT NULL,
      longitude DECIMAL(10, 7) NOT NULL,
      address VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

      CONSTRAINT fk_booking_user 
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,

      CONSTRAINT fk_booking_station 
        FOREIGN KEY (station_id) REFERENCES stations(id) ON DELETE SET NULL,

      CONSTRAINT fk_booking_recycler 
        FOREIGN KEY (recycler_id) REFERENCES users(id) ON DELETE SET NULL
    )
  `);

  console.log("✅ Tables ensured");
};

/* ----------------------- SERVER START ----------------------- */

const PORT = Number(process.env.PORT) || 4000;

const startServer = async () => {
  try {
    await createTables();

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();