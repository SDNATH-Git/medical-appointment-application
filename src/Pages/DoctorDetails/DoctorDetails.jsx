import React from 'react';
import { FaRegRegistered } from "react-icons/fa";
import { BsExclamationSquare } from "react-icons/bs";
import { Link, useLoaderData, useParams } from 'react-router';
import { toast } from 'react-toastify';

const DoctorDetails = () => {

    const { id } = useParams();
    const DoctorId = parseInt(id);
    const DoctorData = useLoaderData();
    const SingleDoctor = DoctorData.find(Doctor => Doctor.id === DoctorId);
    const { img, education, name, speciality, experience, registration_number, chamber, available_days, fee } = SingleDoctor;
    console.log(SingleDoctor);



    const handleAppointment = () => {
        const storedAppointments = JSON.parse(localStorage.getItem('appointments')) || [];
        const isAlreadyBooked = storedAppointments.find(appointment => appointment.id === DoctorId);

        if (isAlreadyBooked) {
            toast.error('You already booked an appointment with this doctor!');
        } else {
            const newAppointment = {
                id: DoctorId,
                name,
                fee,
                education,
                speciality,
                img
            };
            localStorage.setItem('appointments', JSON.stringify([...storedAppointments, newAppointment]));
            toast.success(`Appointment booked with Dr. ${name}`);
            navigate('/bookings');
        }
    };



    return (
        <div className='bg-[#EFEFEF]'>
            <div className='w-11/12 mx-auto'>
                <div className='py-11'>
                    <div className='bg-white p-3 md:p-10 rounded-3xl'>
                        <h1 className='text-2xl md:text-4xl font-bold text-center pt-4'>Doctor’s Profile Details</h1>
                        <p className=' md:px-28 text-center py-4'>As a medical provider, sharing information about your services online might help you reach new patients and build credibility. A professional profile is a marketing tool you can use to share your background and specialties with potential patients.</p>
                    </div>

                    {/* Doctor Details section  */}
                    <div className='flex flex-col md:flex-row justify-around  gap-4 md:gap-6 bg-white p-6 md:p-10 my-8 rounded-3xl'>
                        <div className='md:w-[40%] '>
                            <img className='rounded-2xl' src={img} alt="" />
                        </div>

                        <div className='md:w-[60%] space-y-1'>
                            <h1 className='text-2xl md:text-3xl font-bold'>{name}</h1>
                            <h2 className='text-[#0F0F0F99]'>{education}</h2>
                            <h3 className='text-[#0F0F0F99]'>{speciality}</h3>
                            <h4 className='text-[#0F0F0F99] mt-3'>Working At</h4>
                            <h5 className='font-bold'>{chamber}</h5>
                            <p className='border border-dashed border-gray-400 mt-2'></p>
                            <h1 className='flex items-center gap-2 py-1'><FaRegRegistered size={16} /> Reg No : {registration_number}</h1>
                            <p className='border border-dashed border-gray-400 mb-2'></p>
                            <h6 className='font-bold py-1'>Available Days:
                                {available_days.map((available, index) => <button
                                    className='btn gap-1 md:gap-3 ml-1 md:ml-4 px-4 text-[#FFA000] rounded-3xl bg-[#FFA0001A]' key={index} available={available}>{available}</button>)}
                            </h6>
                            <p className='font-bold'>Consultation Fee :  <span className='text-[#176AE5]'>Taka : {fee}</span> <span className='text-[#14141480]'>(incl. Vat) </span> <span className='text-[#176AE5]'>Per consultation</span> </p>

                        </div>

                    </div>

                    {/* Booking */}
                    <div className='bg-white p-6 md:p-10 rounded-3xl'>
                        <h1 className='text-2xl md:text-4xl font-bold text-center'>Book an Appointment</h1>
                        <p className='border border-dashed border-gray-400 mt-4'></p>
                        <div className='flex justify-between items-center py-3'>
                            <div><h1 className='md:text-xl font-bold'>Availability</h1></div>
                            <div><button className='btn rounded-3xl text-[#09982F] bg-[#09982F1A]'>Doctor Available Today</button></div>
                        </div>
                        <p className='border border-dashed border-gray-400 mb-4'></p>

                        <h2 className='flex md:items-center gap-2 text-[#FFA000] bg-[#FFA0001A] p-3 rounded-3xl text-xs font-bold md:w-[85%]'><BsExclamationSquare size={16} /> Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</h2>

                        <Link to={'/Bookings'}>
                            <button onClick={handleAppointment}
                                className='btn text-white bg-[#176AE5] my-4 rounded-3xl w-full'>
                                Book Appointment Now
                            </button>
                        </Link>
                    </div>



                </div>

            </div>

        </div>
    );
};

export default DoctorDetails;