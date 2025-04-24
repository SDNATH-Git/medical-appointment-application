import React from 'react';
import Logoimg from "../../assets/logo.png";
import { NavLink } from 'react-router';
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa6";

const Footer = () => {
    const Links = <>
        <li className='md:mx-4 font-medium'>
            <NavLink
                to="/"
                className={({ isActive }) => isActive ? ' border-b-2 border-[#176AE5] text-[#176AE5]' : ''}
            >Home</NavLink>
        </li>
        <li className='mx-4 font-medium'>
            <NavLink
                to="/Bookings"
                className={({ isActive }) => isActive ? ' border-b-2 border-[#176AE5] text-[#176AE5]' : ''}
            >My-Bookings</NavLink>
        </li>
        <li className='md:mx-4 font-medium'>
            <NavLink
                to="/Blogs"
                className={({ isActive }) => isActive ? ' border-b-2 border-[#176AE5] text-[#176AE5]' : ''}
            >Blogs</NavLink>
        </li>
        <li className='mx-4 font-medium'>
            <NavLink
                to="/Contact"
                className={({ isActive }) => isActive ? ' border-b-2 border-[#176AE5] text-[#176AE5]' : ''}
            >Contact Us</NavLink>
        </li>
    </>

    return (
        <div className='bg-white shadow-xs py-14 px-5 md:px-20'>

            <div className='flex items-center gap-2 justify-center '>
                <img className='w-10 h-10' src={Logoimg} alt="" />
                <h1 className='text-2xl md:text-3xl font-bold'>Phudu</h1>
            </div>

            <div className='mt-5'>
                <ul className='flex justify-center items-center '>
                    {Links}
                </ul>
            </div>

            <p className=' border-1 border-dashed my-5 border-gray-400'></p>

            <div className='flex justify-center items-center gap-3'>
                <a href="https://www.facebook.com/sd.nath.9400/"><FaFacebook color='Blue' size={25} /></a>
                <a href="https://www.linkedin.com/in/sd-nath-359703255/"><FaLinkedin color='Blue' size={25} /></a>
                <a href="https://x.com/SDNATH1971"><FaSquareXTwitter size={25} /></a>
                <a href="https://www.youtube.com/@sdnath6427"><FaYoutube color='red' size={33} /></a>

            </div>


        </div>
    );
};

export default Footer;