const db = require('../config/db');

/* ================= CREATE BOOKING ================= */
const createBooking = async ({
  userId,
  recyclerId = null,
  pickupDate,
  status = "pending",
  latitude,
  longitude,
  address
}) => {
  const [result] = await db.execute(
    `INSERT INTO bookings
    (user_id, recycler_id, status, pickup_date, latitude, longitude, address)
    VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [userId, recyclerId, status, pickupDate, latitude, longitude, address]
  );

  return result.insertId;
};

/* ================= GET BOOKING BY ID ================= */
const getBookingById = async (id) => {
  const [rows] = await db.execute(
    `SELECT b.id, b.user_id, b.recycler_id, b.status, b.pickup_date, b.created_at,
            b.latitude, b.longitude, b.address,
            r.name AS recycler_name
     FROM bookings b
     LEFT JOIN users r ON r.id = b.recycler_id
     WHERE b.id = ?
     LIMIT 1`,
    [id]
  );

  return rows[0] || null;
};

/* ================= USER BOOKINGS ================= */
const getBookingsByUser = async (userId, limit = 10, offset = 0) => {
  const parsedLimit = Number(limit) || 10;
  const parsedOffset = Number(offset) || 0;

  const query = `
    SELECT b.id, b.user_id, b.recycler_id, b.status, b.pickup_date, b.created_at,
           b.latitude, b.longitude, b.address,
           r.name AS recycler_name
    FROM bookings b
    LEFT JOIN users r ON r.id = b.recycler_id
    WHERE b.user_id = ?
    ORDER BY b.created_at DESC
    LIMIT ? OFFSET ?
  `;

  const [rows] = await db.query(query, [userId, parsedLimit, parsedOffset]);
  return rows;
};

/* ================= ALL BOOKINGS ================= */
const getAllBookings = async (role, userId) => {
  let query = `
    SELECT b.id, b.user_id, b.recycler_id, b.status, b.pickup_date, b.created_at,
           b.latitude, b.longitude, b.address,
           u.name AS user_name,
           r.name AS recycler_name
    FROM bookings b
    JOIN users u ON u.id = b.user_id
    LEFT JOIN users r ON r.id = b.recycler_id
  `;

  let values = [];

  if (role === 'recycler') {
    query += `
      WHERE b.recycler_id IS NULL OR b.recycler_id = ?
      ORDER BY b.created_at DESC
    `;
    values = [userId];
  } else {
    query += ` ORDER BY b.created_at DESC`;
  }

  const [rows] = await db.execute(query, values);
  return rows;
};

/* ================= BOOKINGS FOR RECYCLER ================= */
const getBookingsForRecycler = async (recyclerId) => {
  const query = `
    SELECT b.id, b.user_id, u.name AS user_name, u.email AS user_email,
           b.latitude AS user_latitude, b.longitude AS user_longitude,
           b.address, b.status, b.pickup_date, b.created_at
    FROM bookings b
    JOIN users u ON u.id = b.user_id
    WHERE b.recycler_id = ?
    ORDER BY b.created_at DESC
  `;

  const [rows] = await db.execute(query, [recyclerId]);
  return rows;
};

/* ================= UPDATE STATUS ================= */
const updateBookingStatus = async (id, status) => {
  const [result] = await db.execute(
    'UPDATE bookings SET status = ? WHERE id = ?',
    [status, id]
  );
  return result.affectedRows;
};

/* ================= ASSIGN RECYCLER ================= */
const assignRecycler = async (id, recyclerId) => {
  const [result] = await db.execute(
    `UPDATE bookings
     SET recycler_id = ?
     WHERE id = ? AND (recycler_id IS NULL OR recycler_id = ?)`,
    [recyclerId, id, recyclerId]
  );

  return result.affectedRows;
};

module.exports = {
  createBooking,
  getBookingById,
  getBookingsByUser,
  getAllBookings,
  getBookingsForRecycler,
  updateBookingStatus,
  assignRecycler
};