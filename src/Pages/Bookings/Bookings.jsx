
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts';
import { toast } from 'react-toastify';
import { Cell } from 'recharts';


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
        toast.error('Doctor Appointment Cancel!');
    };

    // Chart Data Preparation
    const chartData = appointments.map(doc => ({
        name: doc.name || doc.name,
        fee: parseInt(doc.fee),
    }));

    const TriangleBar = (props) => {
        const { fill, x, y, width, height } = props;

        return (
            <path
                d={`M${x},${y + height}
         L${x + width / 2},${y}
         L${x + width},${y + height}
         Z`}
                fill={fill}
            />
        );
    };

    const colors = ['#8884d8', '#82ca9d', '#ffc658', '#ff7f50', '#00C49F'];


    return (
        <div className='bg-[#EFEFEF] min-h-screen py-10 px-4'>
            <div className='w-11/12 mx-auto'>
                {appointments.length > 0 && (
                    <div className='bg-white p-6 rounded-xl shadow-md mb-10'>
                        <ResponsiveContainer width='100%' height={300}>
                            <BarChart data={chartData}>
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Bar
                                    dataKey="fee"
                                    shape={<TriangleBar />}
                                    label={{ position: 'top' }}
                                >
                                    {chartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>

                    </div>
                )}

                {/* Appointments Section */}
                {appointments.length === 0 ? (
                    <div className='text-center mt-20'>
                        <h1 className='text-3xl font-bold text-center mb-2'>You have not Booked any appointment yet</h1>
                        <p className='text-center text-sm text-gray-500 mb-6'>
                            Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.
                        </p>
                        <button
                            onClick={() => navigate('/')}
                            className='mt-4 bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition'>
                            Book an Appointment
                        </button>
                    </div>

                ) : (
                    
                    <div className='space-y-4'>

                        <h1 className='text-3xl font-bold text-center mb-2'>My Today Appointments</h1>
                        <p className='text-center text-sm text-gray-500 mb-6'>
                            Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.
                        </p>

                        {appointments.map((doc) => (
                            <div
                                key={doc.id}
                                className=' bg-white rounded-xl shadow-xs p-6 border border-gray-200 mb-8'
                            >
                                <div className='flex flex-col md:flex-row md:justify-between '>
                                    <div>
                                        <h3 className='text-lg font-bold'>{doc.name}</h3>
                                        <p className='text-sm text-gray-600'>{doc.education}</p>
                                        <p className='text-sm text-gray-600'>{doc.speciality}</p>
                                    </div>
                                    <div className=''>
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
