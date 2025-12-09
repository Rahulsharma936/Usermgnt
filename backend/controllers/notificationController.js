const { sendEmail } = require('../utils/emailService');

const sendNotification = async (req, res) => {
    const { email, subject, message } = req.body;

    try {
        const info = await sendEmail(email, subject, message);
        res.json({ message: 'Email sent successfully', id: info.messageId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to send email', error: error.message });
    }
};

module.exports = { sendNotification };
