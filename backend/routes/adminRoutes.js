const express = require('express');
const router = express.Router();
const { getStats, getAllUsers, deleteUser, updateUserRole, getUserDetails } = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

// All routes are protected and require 'admin' role
router.use(protect);
router.use(authorize('admin'));

router.get('/stats', getStats);
router.get('/users', getAllUsers);
router.delete('/users/:id', deleteUser);
router.put('/users/:id/role', updateUserRole);
router.get('/users/:id/details', getUserDetails);

module.exports = router;
