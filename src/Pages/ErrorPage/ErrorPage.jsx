import React from 'react';
import { Link } from 'react-router-dom';
import { FaRegRegistered } from "react-icons/fa";

const ErrorPage = () => {
    return (
        <div className='bg-[#EFEFEF] py-10'>


            <div className='bg-white p-6 md:p-10 rounded-3xl w-11/12 mx-auto'>
                <h1 className='text-xl md:text-3xl font-bold text-center'>No Doctor Found!!</h1>
                <p className='text-center p-3 '>No Doctor Found with this Registration No:-</p>

                <h1 className='flex items-center gap-2 justify-center'><FaRegRegistered size={16} /> Reg No : Dkak1214</h1>

                <div className='flex justify-center'>
                    <Link to={'/'}>
                        <button className='mt-4 bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700  text-center mb-10 '>
                            Go Back Home
                        </button>
                    </Link>
                </div>
            </div>

        </div >
    );
};

export default ErrorPage;