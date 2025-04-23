
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts';
import { toast } from 'react-toastify';


const Bookings = () => {
    const [appointments, setAppointments] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const storedAppointments = JSON.parse(localStorage.getItem('appointments')) || [];
        setAppointments(storedAppointments);
    }, []);

    const handleCancel = (id) => {
        const updatedAppointments = appointments.filter(app => app.id !== id);
        localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
        setAppointments(updatedAppointments);
    };

    // Chart Data Preparation
    const chartData = appointments.map(doc => ({
        name: doc.name.split(' ')[1] || doc.name, // Simplify name
        fee: parseInt(doc.fee),
    }));

    return (
        <div className='bg-[#F9F9F9] min-h-screen py-10 px-4'>
            <div className='max-w-5xl mx-auto'>
                {/* Chart */}
                {appointments.length > 0 && (
                    <div className='bg-white p-6 rounded-xl shadow-md mb-10'>
                        <ResponsiveContainer width='100%' height={300}>
                            <BarChart data={chartData}>
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="fee" fill="#00BFFF" radius={[10, 10, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                )}

                {/* Heading */}
                <h1 className='text-3xl font-bold text-center mb-2'>My Today Appointments</h1>
                <p className='text-center text-sm text-gray-500 mb-6'>
                    Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.
                </p>

                {/* Appointments Section */}
                {appointments.length === 0 ? (
                    <div className='text-center mt-20'>
                        <h2 className='text-lg font-semibold'>No appointments found!</h2>
                        <button
                            onClick={() => navigate('/')}
                            className='mt-4 bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition'>
                            Go to Homepage
                        </button>
                    </div>
                ) : (
                    <div className='space-y-4'>
                        {appointments.map((doc) => (
                            <div
                                key={doc.id}
                                className=' bg-white rounded-xl shadow-xs p-6 border border-gray-200 mb-8'
                            >
                                <div className='flex justify-between '>
                                    <div>
                                        <h3 className='text-lg font-bold'>{doc.name}</h3>
                                        <p className='text-sm text-gray-600'>{doc.education}</p>
                                        <p className='text-sm text-gray-600'>{doc.speciality}</p>
                                    </div>
                                    <div className='text-right'>
                                        <p className='text-md font-medium text-gray-800'>
                                            Appointment Fee: {doc.fee} Taka + Vat
                                        </p>
                                    </div>
                                </div>
                                <p className='border border-dashed border-gray-400 mt-4'></p>

                                <button
                                    onClick={() => handleCancel(doc.id)}
                                    className='mt-2 text-red-500 border border-red-500 px-4 py-2 rounded-full hover:bg-red-100 transition w-full'>
                                    Cancel Appointment
                                </button>
                            </div>

                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Bookings;
