const Booking = require('../models/Booking');

// @desc    Get all bookings
// @route   GET /api/v1/bookings
// @access  Private (Admin/Staff)
exports.getBookings = async (req, res) => {
    try {
        let query;

        // If user is admin/staff, get all bookings. Otherwise, get only their bookings.
        if (req.user.role === 'admin' || req.user.role === 'staff') {
            query = Booking.find().populate('vehicle').populate('user', 'name email');
        } else {
            query = Booking.find({ user: req.user.id }).populate('vehicle');
        }

        const bookings = await query;
        res.status(200).json({ success: true, count: bookings.length, data: bookings });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// @desc    Get single booking
// @route   GET /api/v1/bookings/:id
// @access  Private
exports.getBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id).populate('vehicle').populate('user', 'name email');
        
        if (!booking) {
            return res.status(404).json({ success: false, message: 'Booking not found' });
        }

        // Make sure user owns booking or is admin/staff
        if (booking.user._id.toString() !== req.user.id && req.user.role === 'customer') {
            return res.status(403).json({ success: false, message: 'Not authorized to access this booking' });
        }

        res.status(200).json({ success: true, data: booking });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// @desc    Add booking
// @route   POST /api/v1/bookings
// @access  Private (Customer)
exports.addBooking = async (req, res) => {
    try {
        req.body.user = req.user.id;
        
        const booking = await Booking.create(req.body);
        res.status(201).json({ success: true, data: booking });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// @desc    Update booking status
// @route   PUT /api/v1/bookings/:id
// @access  Private (Admin/Staff)
exports.updateBooking = async (req, res) => {
    try {
        let booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({ success: false, message: 'Booking not found' });
        }

        booking = await Booking.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({ success: true, data: booking });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};
