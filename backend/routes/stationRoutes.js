const express = require('express');

const {
  getStations,
  getNearestStations,
  createStation,
  deleteStation
} = require('../controllers/stationController');
const { protect, requireRole } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getStations);
router.get('/nearest', getNearestStations);
router.post('/', protect, requireRole('admin'), createStation);
router.delete('/:id', protect, requireRole('admin'), deleteStation);

module.exports = router;
