const User = require('../models/User');


const getAnalytics = async (req, res) => {
    try {

        const cityData = await User.aggregate([
            {
                $group: {
                    _id: '$city',
                    count: { $sum: 1 },
                },
            },
            {
                $sort: { count: -1 },
            },
        ]);


        const countryData = await User.aggregate([
            {
                $group: {
                    _id: '$country',
                    count: { $sum: 1 },
                },
            },
            {
                $sort: { count: -1 },
            },
        ]);

        res.json({
            cityData,
            countryData,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getAnalytics };
