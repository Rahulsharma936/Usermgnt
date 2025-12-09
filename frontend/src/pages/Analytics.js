import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Analytics = () => {
    const [analytics, setAnalytics] = useState({ cityData: [], countryData: [] });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/analytics');
                setAnalytics(res.data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching analytics:', error);
                setLoading(false);
            }
        };

        fetchAnalytics();
    }, []);

    if (loading) return <div className="text-center mt-10 text-xl text-gray-600">Loading Analytics...</div>;

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-800 text-center mb-4">User Analytics</h2>

            <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold mb-4 text-indigo-700 border-b pb-2">Users by City</h3>
                {analytics.cityData.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="min-w-full leading-normal">
                            <thead>
                                <tr>
                                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-50 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">City</th>
                                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-50 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Count</th>
                                </tr>
                            </thead>
                            <tbody>
                                {analytics.cityData.map((item) => (
                                    <tr key={item._id} className="hover:bg-gray-50">
                                        <td className="px-5 py-4 border-b border-gray-200 text-sm text-gray-900 font-medium">{item._id || 'Unknown'}</td>
                                        <td className="px-5 py-4 border-b border-gray-200 text-sm text-gray-900 font-bold">{item.count}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p className="text-gray-500 italic">No city data available</p>
                )}
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold mb-4 text-pink-700 border-b pb-2">Users by Country</h3>
                {analytics.countryData.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="min-w-full leading-normal">
                            <thead>
                                <tr>
                                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-50 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Country</th>
                                    <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-50 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Count</th>
                                </tr>
                            </thead>
                            <tbody>
                                {analytics.countryData.map((item) => (
                                    <tr key={item._id} className="hover:bg-gray-50">
                                        <td className="px-5 py-4 border-b border-gray-200 text-sm text-gray-900 font-medium">{item._id}</td>
                                        <td className="px-5 py-4 border-b border-gray-200 text-sm text-gray-900 font-bold">{item.count}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p className="text-gray-500 italic">No country data available</p>
                )}
            </div>
        </div>
    );
};

export default Analytics;
