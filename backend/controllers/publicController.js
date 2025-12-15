const User = require('../models/User');
const Order = require('../models/Order');
const Warehouse = require('../models/Warehouse');

// @desc    Get public homepage statistics
// @route   GET /api/public/stats
// @access  Public
exports.getPublicStats = async (req, res) => {
    try {
        // 1. Total Volume Traded (Sum of all order items quantities)
        // Note: This assumes quantity is consistent. For a real app, we'd convert units.
        const orders = await Order.find({ status: { $ne: 'cancelled' } }); // Exclude cancelled
        let totalVolume = 0;
        orders.forEach(order => {
            order.items.forEach(item => {
                totalVolume += (item.quantity || 0);
            });
        });

        // 2. Active Farmers (Count of users with role 'farmer')
        const activeFarmers = await User.countDocuments({ role: 'farmer' });

        // 3. Storage Capacity (Sum of totalCapacity of all warehouses)
        const warehouses = await Warehouse.find();
        const storageCapacity = warehouses.reduce((acc, warehouse) => acc + (warehouse.totalCapacity || 0), 0);

        res.status(200).json({
            success: true,
            data: {
                totalVolume,
                activeFarmers,
                storageCapacity
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error fetching stats' });
    }
};
