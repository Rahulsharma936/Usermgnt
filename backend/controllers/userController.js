const User = require('../models/User');
const { sendEmail } = require('../utils/emailService');


const getUsers = async (req, res) => {
    try {
        const users = await User.find({});
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const createUser = async (req, res) => {
    try {
        const { name, email, phone, city, state, country } = req.body;

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const user = await User.create({
            name,
            email,
            phone,
            city,
            state,
            country,
        });

        // Send welcome email
        const subject = 'Welcome to User Management System';
        const message = `Hello ${name},\n\nWelcome to our platform! We are excited to have you on board.\n\nBest regards,\nUser Management Team`;

        console.log('Attempting to send email to:', email);
        try {
            await sendEmail(email, subject, message);
            console.log(`Welcome email sent to ${email}`);
        } catch (emailError) {
            console.error('Error sending welcome email details:', emailError);
            // Don't fail the request if email fails, just log it
        }

        res.status(201).json(user);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};


const updateUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (user) {
            user.name = req.body.name || user.name;
            user.email = req.body.email || user.email;
            user.phone = req.body.phone || user.phone;
            user.city = req.body.city || user.city;
            user.state = req.body.state || user.state;
            user.country = req.body.country || user.country;

            const updatedUser = await user.save();
            res.json(updatedUser);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};


const deleteUser = async (req, res) => {
    console.log('Delete request received for ID:', req.params.id);
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        console.log('Delete result:', user);

        if (user) {
            res.json({ message: 'User removed' });
        } else {
            console.log('User not found for ID:', req.params.id);
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        console.error('Delete error:', error);
        res.status(500).json({ message: error.message });
    }
};


const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (user) {
            res.json(user);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {

    getUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
};
