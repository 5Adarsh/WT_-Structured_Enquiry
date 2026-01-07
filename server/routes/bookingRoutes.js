const express = require('express');
const router = express.Router();
const {
  createBooking,
  getBookings,
  getBooking,
  updateBooking,
  deleteBooking,
} = require('../controllers/bookingController');
const { protect, authorize } = require('../middleware/auth');

// All routes require authentication
router.use(protect);

// Client can create bookings, manager can view all
router.route('/').get(getBookings).post(authorize('client'), createBooking);

// Get single booking
router.get('/:id', getBooking);

// Manager can update booking status
router.put('/:id', authorize('manager'), updateBooking);

// Delete booking (client can delete their own, manager can delete any)
router.delete('/:id', deleteBooking);

module.exports = router;
