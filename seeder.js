const User = require('../models/User');
const Vehicle = require('../models/Vehicle');
const bcrypt = require('bcrypt');

const seedData = async () => {
    try {
        console.log('Running seeder...');

        // 1. Create Default Admin and Staff Users
        const adminEmail = 'admin@example.com';
        const staffEmail = 'staff@example.com';

        // Delete existing to fix double-hashing issue from previous runs
        await User.deleteOne({ email: adminEmail });
        await User.deleteOne({ email: staffEmail });

        await User.create({
            name: 'System Admin',
            email: adminEmail,
            password: 'Admin@123',
            role: 'admin'
        });
        console.log('Default Admin user created.');

        await User.create({
            name: 'System Staff',
            email: staffEmail,
            password: 'Staff@123',
            role: 'staff'
        });
        console.log('Default Staff user created.');

        // 2. Seed Vehicles if empty
        const vehicleCount = await Vehicle.countDocuments();
        if (vehicleCount === 0) {
            const sampleVehicles = [
                {
                    brand: 'Bugatti',
                    model: 'Chiron Pur Sport',
                    price: 300000000,
                    fuelType: 'Petrol',
                    year: 2023,
                    images: ['https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=800'],
                    panoramaUrl: '/interior-360.png',
                    description: 'The Bugatti Chiron Pur Sport is an uncompromising hyper sports car created for corners.',
                    stock: 2
                },
                {
                    brand: 'Lamborghini',
                    model: 'Aventador SVJ',
                    price: 75000000,
                    fuelType: 'Petrol',
                    year: 2022,
                    images: ['https://images.unsplash.com/photo-1544636331-e26879cd30f5?auto=format&fit=crop&q=80&w=800'],
                    panoramaUrl: '/interior-360.png',
                    description: 'The Aventador SVJ is the most track-focused Aventador ever produced.',
                    stock: 1
                },
                {
                    brand: 'Rolls Royce',
                    model: 'Phantom Series II',
                    price: 45000000,
                    fuelType: 'Petrol',
                    year: 2023,
                    images: ['https://images.unsplash.com/photo-1631269383437-56543b59938b?auto=format&fit=crop&q=80&w=800'],
                    panoramaUrl: '/interior-360.png',
                    description: 'The pinnacle of luxury. Phantom offers an unparalleled magic carpet ride.',
                    stock: 3
                },
                {
                    brand: 'Ferrari',
                    model: 'SF90 Stradale',
                    price: 55000000,
                    fuelType: 'Hybrid',
                    year: 2024,
                    images: ['https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800'],
                    panoramaUrl: '/interior-360.png',
                    description: 'Ferrari\'s first plug-in hybrid electric vehicle, delivering extreme performance.',
                    stock: 2
                },
                {
                    brand: 'Porsche',
                    model: '911 Turbo S',
                    price: 25000000,
                    fuelType: 'Petrol',
                    year: 2024,
                    images: ['https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800'],
                    panoramaUrl: 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/2294472375_24a3b8ef46_o.jpg',
                    description: 'The perfect sports car for everyday use, offering incredible speed and precision.',
                    stock: 4
                }
            ];

            await Vehicle.insertMany(sampleVehicles);
            console.log('Sample vehicles seeded successfully.');
        } else {
            console.log('Vehicles collection is not empty, skipping vehicle seed.');
        }
        
    } catch (error) {
        console.error('Error in seeder:', error);
    }
};

module.exports = seedData;
