const express = require('express');
const router = express.Router();
const { submitContactQuery, getContactQueries } = require('../controllers/contactController');
const { protect, authorize } = require('../middleware/auth');

router.post('/', submitContactQuery);
router.get('/', protect, authorize('admin'), getContactQueries);

module.exports = router;
