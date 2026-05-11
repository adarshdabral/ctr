const {
  createBooking,
  getBookingById,
  getBookingsByUser,
  getAllBookings,
  updateBookingStatus,
  assignRecycler,
  getBookingsForRecycler
} = require('../models/bookingModel');

const nextStatusMap = {
  pending: 'accepted',
  accepted: 'completed'
};

/* ================= CREATE BOOKING ================= */
const createBookingHandler = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ message: 'Unauthorized user context missing' });
    }

    const { recycler_id, latitude, longitude, address } = req.body;

    // ✅ Validation
    if (!recycler_id || latitude === undefined || longitude === undefined || !address) {
      return res.status(400).json({
        message: 'recycler_id, latitude, longitude and address are required'
      });
    }

    const recyclerId = Number(recycler_id);
    if (!Number.isInteger(recyclerId) || recyclerId <= 0) {
      return res.status(400).json({ message: 'recycler_id must be a positive integer' });
    }

    if (!Number.isFinite(Number(latitude)) || !Number.isFinite(Number(longitude))) {
      return res.status(400).json({ message: 'latitude and longitude must be valid numbers' });
    }

    if (String(address).trim().length < 3) {
      return res.status(400).json({ message: 'address must be at least 3 characters' });
    }

    const pickupDate = new Date();

    // ✅ FIX: removed stationId completely
    await createBooking({
      userId: req.user.id,
      recyclerId,
      pickupDate,
      status: 'pending',
      latitude: Number(latitude),
      longitude: Number(longitude),
      address: String(address).trim()
    });

    return res.status(201).json({ message: 'Booking created successfully' });

  } catch (error) {
    console.error('[createBooking]', error);
    return res.status(500).json({ message: 'Failed to create booking' });
  }
};

/* ================= USER BOOKINGS ================= */
const getUserBookingsHandler = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ message: 'Unauthorized user context missing' });
    }

    const page = Number.parseInt(req.query.page, 10) || 1;
    const limit = Number.parseInt(req.query.limit, 10) || 10;
    const offset = (page - 1) * limit;

    const bookings = await getBookingsByUser(req.user.id, limit, offset);
    return res.status(200).json(bookings);

  } catch (error) {
    console.error('[getUserBookings]', error);
    return res.status(500).json({ message: 'Failed to fetch bookings' });
  }
};

/* ================= ALL BOOKINGS ================= */
const getAllBookingsHandler = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ message: 'Unauthorized user context missing' });
    }

    const bookings = await getAllBookings(req.user.role, req.user.id);
    return res.status(200).json(bookings);

  } catch (error) {
    console.error('[getAllBookings]', error);
    return res.status(500).json({ message: 'Failed to fetch bookings' });
  }
};

/* ================= RECYCLER BOOKINGS ================= */
const getRecyclerBookingsHandler = async (req, res) => {
  try {
    if (!req.user?.id) return res.status(401).json({ message: 'Unauthorized' });

    if (req.user.role !== 'recycler') {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const bookings = await getBookingsForRecycler(req.user.id);
    return res.status(200).json(bookings);

  } catch (error) {
    console.error('[getRecyclerBookings]', error);
    return res.status(500).json({ message: 'Failed to fetch recycler bookings' });
  }
};

/* ================= UPDATE STATUS ================= */
const updateBookingStatusHandler = async (req, res) => {
  try {
    const bookingId = Number(req.params.id);
    const { status } = req.body;

    if (!Number.isInteger(bookingId) || bookingId <= 0) {
      return res.status(400).json({ message: 'Valid booking id is required' });
    }

    if (!status) {
      return res.status(400).json({ message: 'status is required' });
    }

    const booking = await getBookingById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // ✅ Recycler can claim booking
    if (req.user.role === 'recycler') {
      const assigned = await assignRecycler(bookingId, req.user.id);
      if (!assigned) {
        return res.status(403).json({ message: 'Booking already assigned to another recycler' });
      }
    } else if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Forbidden' });
    }

    const expectedNextStatus = nextStatusMap[booking.status];

    if (!expectedNextStatus || status !== expectedNextStatus) {
      return res.status(400).json({
        message: `Invalid transition: ${booking.status} → ${expectedNextStatus || 'none'}`
      });
    }

    await updateBookingStatus(bookingId, status);

    return res.status(200).json({ message: 'Booking status updated successfully' });

  } catch (error) {
    console.error('[updateBookingStatus]', error);
    return res.status(500).json({ message: 'Failed to update booking status' });
  }
};

module.exports = {
  createBooking: createBookingHandler,
  getUserBookings: getUserBookingsHandler,
  getAllBookings: getAllBookingsHandler,
  getRecyclerBookings: getRecyclerBookingsHandler,
  updateBookingStatus: updateBookingStatusHandler
};