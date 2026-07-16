const express = require('express');
const { getBookings, getBooking, addBooking, updateBooking } = require('../controllers/bookingController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect); // All routes below are protected

router.route('/')
    .get(getBookings)
    .post(authorize('customer', 'admin', 'staff'), addBooking);

router.route('/:id')
    .get(getBooking)
    .put(authorize('admin', 'staff'), updateBooking);

module.exports = router;
