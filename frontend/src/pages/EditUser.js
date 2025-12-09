import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const EditUser = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        city: '',
        state: '',
        country: '',
    });
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();
    const { id } = useParams();

    const { name, email, phone, city, state, country } = formData;

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/users/${id}`);
                setFormData(res.data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching user:', error);
                alert('Error loading user data');
                setLoading(false);
            }
        };

        fetchUser();
    }, [id]);

    const onChange = (e) =>
        setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`http://localhost:5000/api/users/${id}`, formData);
            navigate('/');
        } catch (error) {
            console.error('Error updating user:', error);
            alert('Error updating user');
        }
    };

    if (loading) return <div className="text-center mt-10 text-xl text-gray-600">Loading...</div>;

    return (
        <div className="max-w-2xl mx-auto mt-10 p-6 bg-white border border-gray-200 rounded-lg">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800 border-b pb-4">Edit User</h2>
            <form onSubmit={onSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-gray-700 font-medium mb-1 text-sm">Name</label>
                        <input
                            type="text"
                            name="name"
                            value={name}
                            onChange={onChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 transition-colors"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-medium mb-1 text-sm">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={email}
                            onChange={onChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 transition-colors"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-gray-700 font-medium mb-1 text-sm">Phone</label>
                    <input
                        type="text"
                        name="phone"
                        value={phone}
                        onChange={onChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 transition-colors"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-gray-700 font-medium mb-1 text-sm">City</label>
                        <input
                            type="text"
                            name="city"
                            value={city}
                            onChange={onChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 transition-colors"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-medium mb-1 text-sm">State</label>
                        <input
                            type="text"
                            name="state"
                            value={state}
                            onChange={onChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 transition-colors"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-medium mb-1 text-sm">Country</label>
                        <input
                            type="text"
                            name="country"
                            value={country}
                            onChange={onChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 transition-colors"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full bg-green-600 text-white font-medium py-2 px-4 rounded hover:bg-green-700 transition-colors mt-4"
                >
                    Update User
                </button>
            </form>
        </div>
    );
};

export default EditUser;
