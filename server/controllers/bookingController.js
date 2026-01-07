const Booking = require('../models/Booking');
const Property = require('../models/Property');

// @desc    Create booking
// @route   POST /api/bookings
// @access  Private (Client only)
exports.createBooking = async (req, res) => {
  try {
    // Add user to req.body
    req.body.user = req.user.id;

    // Check if property exists
    const property = await Property.findById(req.body.property);

    if (!property) {
      return res.status(404).json({
        success: false,
        error: 'Property not found',
      });
    }

    // Create booking
    const booking = await Booking.create(req.body);

    // Populate property and user details
    await booking.populate('property', 'title location price');
    await booking.populate('user', 'name email');

    res.status(201).json({
      success: true,
      data: booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Private
exports.getBookings = async (req, res) => {
  try {
    let query;

    // If client, only show their bookings
    if (req.user.role === 'client') {
      query = Booking.find({ user: req.user.id });
    } else {
      // Manager can see all bookings
      query = Booking.find();
    }

    const bookings = await query
      .populate('property', 'title location price images')
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
exports.getBooking = async (req, res) => {
  try {
    let query = Booking.findById(req.params.id);

    // If client, ensure they can only access their own bookings
    if (req.user.role === 'client') {
      query = query.where({ user: req.user.id });
    }

    const booking = await query
      .populate('property', 'title location price images description')
      .populate('user', 'name email');

    if (!booking) {
      return res.status(404).json({
        success: false,
        error: 'Booking not found',
      });
    }

    res.status(200).json({
      success: true,
      data: booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// @desc    Update booking status (Manager only)
// @route   PUT /api/bookings/:id
// @access  Private (Manager only)
exports.updateBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        error: 'Booking not found',
      });
    }

    // Update booking
    const updatedBooking = await Booking.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    )
      .populate('property', 'title location price')
      .populate('user', 'name email');

    res.status(200).json({
      success: true,
      data: updatedBooking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// @desc    Delete booking
// @route   DELETE /api/bookings/:id
// @access  Private
exports.deleteBooking = async (req, res) => {
  try {
    let query = Booking.findById(req.params.id);

    // If client, ensure they can only delete their own bookings
    if (req.user.role === 'client') {
      query = query.where({ user: req.user.id });
    }

    const booking = await query;

    if (!booking) {
      return res.status(404).json({
        success: false,
        error: 'Booking not found',
      });
    }

    await booking.deleteOne();

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};
