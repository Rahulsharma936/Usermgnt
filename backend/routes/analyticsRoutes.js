const express = require('express');
const router = express.Router();
const { getAnalytics } = require('../controllers/analyticsController');
const { sendNotification } = require('../controllers/notificationController');

router.get('/analytics', getAnalytics);
router.post('/notify', sendNotification);

module.exports = router;
