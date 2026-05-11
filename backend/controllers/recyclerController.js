const { getNearestRecyclers } = require('../models/userModel');

const getNearest = async (req, res) => {
  try {
    const lat = Number(req.query.lat);
    const lng = Number(req.query.lng);
    const limit = Number(req.query.limit) || 20;

    if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
      return res.status(400).json({ message: 'Valid lat and lng query params are required' });
    }

    const recyclers = await getNearestRecyclers(lat, lng, limit);
    const result = recyclers.map((r) => ({
      id: r.id,
      name: r.name,
      latitude: Number(r.latitude),
      longitude: Number(r.longitude),
      distance: Number(Number(r.distance).toFixed(2))
    }));

    return res.status(200).json(result);
  } catch (error) {
    console.error('[getNearestRecyclers]', error);
    return res.status(500).json({ message: 'Failed to fetch nearest recyclers' });
  }
};

module.exports = { getNearest };
