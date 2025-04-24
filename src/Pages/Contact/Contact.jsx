import React from 'react';
import Erroimg from '../../assets/error.jpg';
import { Link } from 'react-router';

const Contact = () => {
    return (
        <div className='bg-[#EFEFEF]'>
            <div className='flex flex-col items-center justify-center'>
                <img className='w-[300px] md:w-[500px] p-6' src={Erroimg} alt="" />
            </div>
            <h1 className='text-2xl md:text-4xl font-bold text-center text-red-600 py-4'>404-Page Not Found</h1>
            <p className=' md:text-2xl text-center'>Oops! The page your looking for doesn't exist</p>

            <div className='flex justify-center'>
                <Link to={'/'}>
                    <button className='mt-4 bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700  text-center mb-10 '>
                        Go Back Home
                    </button>
                </Link>

            </div>

        </div>
    );
};

export default Contact;