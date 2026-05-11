const db = require('../config/db');

const findUserByEmail = async (email) => {
  const [rows] = await db.execute(
    'SELECT id, name, email, password, role, created_at FROM users WHERE email = ? LIMIT 1',
    [email]
  );
  return rows[0] || null;
};

const findUserById = async (id) => {
  const [rows] = await db.execute(
    'SELECT id, name, email, role, latitude, longitude, created_at FROM users WHERE id = ? LIMIT 1',
    [id]
  );
  return rows[0] || null;
};

const getNearestRecyclers = async (lat, lng, limit = 20) => {
  const parsedLat = Number(lat);
  const parsedLng = Number(lng);
  const parsedLimit = Number.isInteger(Number(limit)) ? Number(limit) : 20;
  if (!Number.isFinite(parsedLat) || !Number.isFinite(parsedLng)) {
    throw new Error('Invalid coordinates');
  }

  const query = `
    SELECT id, name, email, latitude, longitude,
    (6371 * ACOS(
      COS(RADIANS(?)) * COS(RADIANS(latitude)) *
      COS(RADIANS(longitude) - RADIANS(?)) +
      SIN(RADIANS(?)) * SIN(RADIANS(latitude))
    )) AS distance
    FROM users
    WHERE role = 'recycler' AND latitude IS NOT NULL AND longitude IS NOT NULL
    ORDER BY distance ASC
    LIMIT ?
  `;

  const values = [parsedLat, parsedLng, parsedLat, parsedLimit];
  const [rows] = await db.query(query, values);
  return rows;
};

const createUser = async ({ name, email, password, role, latitude = null, longitude = null }) => {
  const [result] = await db.execute(
    'INSERT INTO users (name, email, password, role, latitude, longitude) VALUES (?, ?, ?, ?, ?, ?)',
    [name, email, password, role, latitude, longitude]
  );
  return result.insertId;
};

const updateUserProfile = async (id, { name, email }) => {
  const [result] = await db.execute(
    'UPDATE users SET name = ?, email = ? WHERE id = ?',
    [name, email, id]
  );
  return result.affectedRows;
};

module.exports = {
  findUserByEmail,
  findUserById,
  createUser,
  updateUserProfile,
  getNearestRecyclers
};
