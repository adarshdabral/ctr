const {
  getAllStations,
  getNearestStations: getNearestStationsFromDB, // ✅ rename
  createStation,
  deleteStationById
} = require('../models/stationModel');

const getStations = async (req, res) => {
  try {
    const stations = await getAllStations();
    return res.status(200).json(stations);
  } catch (error) {
    console.error('[getStations]', error);
    return res.status(500).json({ message: 'Failed to fetch stations' });
  }
};

const getNearestStations = async (req, res) => {
  try {
    const lat = Number(req.query.lat);
    const lng = Number(req.query.lng);

    if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
      return res.status(400).json({ message: 'Valid lat and lng query params are required' });
    }

    const stations = await getNearestStationsFromDB(lat, lng); // ✅ fixed

    return res.status(200).json(
      stations.map((station) => ({
        ...station,
        distance: Number(Number(station.distance).toFixed(2))
      }))
    );
  } catch (error) {
    console.error('[getNearestStations]', error);
    return res.status(500).json({ message: 'Failed to fetch nearest stations' });
  }
};

const createStationHandler = async (req, res) => {
  try {
    const { name, latitude, longitude, address, capacity } = req.body;
    if (!name || !address) {
      return res.status(400).json({ message: 'name and address are required' });
    }
    if (!Number.isFinite(Number(latitude)) || !Number.isFinite(Number(longitude))) {
      return res.status(400).json({ message: 'latitude and longitude must be valid numbers' });
    }
    const createdId = await createStation({
      name: String(name).trim(),
      latitude: Number(latitude),
      longitude: Number(longitude),
      address: String(address).trim(),
      capacity: Number.isFinite(Number(capacity)) ? Number(capacity) : 0
    });
    return res.status(201).json({ id: createdId, message: 'Station created successfully' });
  } catch (error) {
    console.error('[createStation]', error);
    return res.status(500).json({ message: 'Failed to create station' });
  }
};

const deleteStationHandler = async (req, res) => {
  try {
    const stationId = Number(req.params.id);
    if (!Number.isInteger(stationId) || stationId <= 0) {
      return res.status(400).json({ message: 'Valid station id is required' });
    }
    const affectedRows = await deleteStationById(stationId);
    if (!affectedRows) {
      return res.status(404).json({ message: 'Station not found' });
    }
    return res.status(200).json({ message: 'Station deleted successfully' });
  } catch (error) {
    console.error('[deleteStation]', error);
    return res.status(500).json({ message: 'Failed to delete station' });
  }
};

module.exports = {
  getStations,
  getNearestStations,
  createStation: createStationHandler,
  deleteStation: deleteStationHandler
};
