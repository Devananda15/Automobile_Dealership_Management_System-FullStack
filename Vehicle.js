const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
    brand: {
        type: String,
        required: [true, 'Please add a brand']
    },
    model: {
        type: String,
        required: [true, 'Please add a model']
    },
    price: {
        type: Number,
        required: [true, 'Please add a price']
    },
    fuelType: {
        type: String,
        required: [true, 'Please add a fuel type']
    },
    year: {
        type: Number,
        required: [true, 'Please add a year']
    },
    images: {
        type: [String],
        default: []
    },
    panoramaUrl: {
        type: String,
        default: '/interior-360.png'
    },
    description: {
        type: String,
        required: [true, 'Please add a description']
    },
    stock: {
        type: Number,
        default: 1
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Vehicle', vehicleSchema);
