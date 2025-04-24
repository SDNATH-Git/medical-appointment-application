import React from 'react';
import Bannerimg from '../../assets/banner-img-1.png';
import Bannerimg22 from '../../assets/banner22.jpg';

const Banner = () => {
    return (
        <div className='bg-[#EFEFEF]  p-6'>
            <div className=' border-3 border-white rounded-3xl p-5 md:p-10 bg-linear-to-br from-[#EFEFEF] to-white'>
                <h1 className='text-xl md:text-3xl font-bold text-center py-2 md:py-4'>Dependable Care, Backed by Trusted <span><br className=' hidden md:block' /></span> Professionals.</h1>

                <h2 className='text-xs text-center '>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a <span><br className=' hidden md:block' /></span> routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</h2>

                <div className='flex justify-center items-center gap-2 md:gap-3 py-4 md:py-6'>
                    <input className='bg-white py-2 md:py-3 px-2 md:px-5 w-44 md:w-96 border  border-gray-400 rounded-3xl' type="text" name="" id="" placeholder='Search any Doctor..' />

                    <button className='btn bg-[#176AE5] px-4 md:px-10 py-3 md:py-6 rounded-3xl text-white'>Search Now</button>
                </div>

                <div className='flex justify-center items-center gap-2 md:gap-4 '>
                    <img className='w-[140px] md:w-[450px]' src={Bannerimg} alt="" />
                    <img className='w-[130px] md:w-[420px] rounded-xs md:rounded-xl shadow-none ' src={Bannerimg22} alt="" />
                </div>
            </div>

        </div>
    );
};

export default Banner;