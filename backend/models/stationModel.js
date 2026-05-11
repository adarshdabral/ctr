const db = require('../config/db');

const getAllStations = async () => {
  const [rows] = await db.execute(
    'SELECT id, name, latitude, longitude, address, capacity FROM stations'
  );
  return rows;
};

const getNearestStations = async (lat, lng, limit = 10) => {
  const parsedLat = Number(lat);
  const parsedLng = Number(lng);
  const parsedLimit = Number.isInteger(Number(limit)) ? Number(limit) : 10;
  if (!Number.isFinite(parsedLat) || !Number.isFinite(parsedLng)) {
    throw new Error('Invalid coordinates');
  }

  const query = `
    SELECT id, name, address, latitude, longitude,
    (6371 * ACOS(
      COS(RADIANS(?)) * COS(RADIANS(latitude)) *
      COS(RADIANS(longitude) - RADIANS(?)) +
      SIN(RADIANS(?)) * SIN(RADIANS(latitude))
    )) AS distance
    FROM stations
    ORDER BY distance ASC
    LIMIT ?
  `;

  const values = [parsedLat, parsedLng, parsedLat, parsedLimit];
  console.log('VALUES:', values);
  const [rows] = await db.query(query, values);

  return rows;
};

const findStationById = async (id) => {
  const [rows] = await db.execute(
    'SELECT id, name, latitude, longitude, address, capacity FROM stations WHERE id = ? LIMIT 1',
    [id]
  );
  return rows[0] || null;
};

const createStation = async ({ name, latitude, longitude, address, capacity }) => {
  const [result] = await db.execute(
    'INSERT INTO stations (name, latitude, longitude, address, capacity) VALUES (?, ?, ?, ?, ?)',
    [name, latitude, longitude, address, capacity]
  );
  return result.insertId;
};

const deleteStationById = async (id) => {
  const [result] = await db.execute('DELETE FROM stations WHERE id = ?', [id]);
  return result.affectedRows;
};

module.exports = {
  getAllStations,
  getNearestStations,
  findStationById
  ,
  createStation,
  deleteStationById
};
