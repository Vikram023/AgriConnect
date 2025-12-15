const ContactMessage = require('../models/ContactMessage');

// @desc    Submit a contact query
// @route   POST /api/contact
// @access  Public
exports.submitContactQuery = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        const contactMsg = await ContactMessage.create({
            name,
            email,
            subject,
            message
        });

        res.status(201).json({
            success: true,
            data: contactMsg,
            message: 'Message sent successfully!'
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server Error submitting query'
        });
    }
};

// @desc    Get all contact queries (Admin only)
// @route   GET /api/contact
// @access  Private/Admin
exports.getContactQueries = async (req, res) => {
    try {
        const messages = await ContactMessage.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: messages.length,
            data: messages
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server Error fetching queries'
        });
    }
};
