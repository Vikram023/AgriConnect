const User = require('../models/User');
const Crop = require('../models/Crop');
const Order = require('../models/Order');
const Warehouse = require('../models/Warehouse');
const StorageRequest = require('../models/StorageRequest');

// @desc    Get system statistics (counts)
// @route   GET /api/admin/stats
// @access  Private (Admin only)
exports.getStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalCrops = await Crop.countDocuments();
        const totalOrders = await Order.countDocuments();
        const totalWarehouses = await Warehouse.countDocuments();

        // Extended stats: Count by role
        const farmerCount = await User.countDocuments({ role: 'farmer' });
        const buyerCount = await User.countDocuments({ role: 'buyer' });
        const warehouseOwnerCount = await User.countDocuments({ role: 'warehouse_owner' });

        res.status(200).json({
            success: true,
            data: {
                totalUsers,
                totalCrops,
                totalOrders,
                totalWarehouses,
                usersByRole: {
                    farmer: farmerCount,
                    buyer: buyerCount,
                    warehouse_owner: warehouseOwnerCount
                }
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error fetching stats' });
    }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private (Admin only)
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password').sort('-createdAt');
        res.status(200).json({
            success: true,
            count: users.length,
            data: users
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error fetching users' });
    }
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private (Admin only)
exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Prevent deleting self or other admins (optional safety)
        if (user.role === 'admin') {
            return res.status(400).json({ message: 'Cannot delete admin accounts' });
        }

        // Cascade Delete Logic
        if (user.role === 'farmer') {
            await Crop.deleteMany({ farmer: user._id });
            await StorageRequest.deleteMany({ farmer: user._id });
        }

        if (user.role === 'warehouse_owner') {
            const warehouses = await Warehouse.find({ owner: user._id });
            const warehouseIds = warehouses.map(w => w._id);
            await StorageRequest.deleteMany({ warehouse: { $in: warehouseIds } });
            await Warehouse.deleteMany({ owner: user._id });
        }

        if (user.role === 'buyer') {
            await Order.deleteMany({ user: user._id });
        }

        await user.deleteOne();

        res.status(200).json({ success: true, message: 'User deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error deleting user' });
    }
};

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
// @access  Private (Admin only)
exports.updateUserRole = async (req, res) => {
    try {
        const { role } = req.body;
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (user.role === 'admin' && role !== 'admin') {
            // Optional: Prevent demoting self or other admins easily? 
            // Letting it slide for now, but usually requires super-admin.
        }

        user.role = role;
        await user.save();

        res.status(200).json({ success: true, data: user, message: 'User role updated' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error updating role' });
    }
};

// @desc    Get comprehensive user details
// @route   GET /api/admin/users/:id/details
// @access  Private (Admin only)
exports.getUserDetails = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        let relatedData = {};

        if (user.role === 'farmer') {
            relatedData.crops = await Crop.find({ farmer: user._id });
            relatedData.storageRequests = await StorageRequest.find({ farmer: user._id }).populate('warehouse', 'name location');
        } else if (user.role === 'warehouse_owner') {
            relatedData.warehouses = await Warehouse.find({ owner: user._id });
        } else if (user.role === 'buyer') {
            relatedData.orders = await Order.find({ user: user._id }).limit(10); // Limit to 10 recent
        }

        res.status(200).json({
            success: true,
            data: {
                user,
                relatedData
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error fetching details' });
    }
};
