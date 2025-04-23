import React from 'react';
import Logoimg from "../../assets/logo.png";
import { Link } from 'react-router';
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa6";

const Footer = () => {
    const Links = <>
        <Link to='/'><li className='mx-2 md:mx-4 font-mono   '>Home</li></Link>
        <Link to='/Bookings'><li className='mx-2 md:mx-4 font-mono '>My-Bookings</li></Link>
        <Link to='/Blogs'><li className='mx-2 md:mx-4 font-mono '>Blogs</li></Link>
        <Link to='/Contact'><li className='mx-2 md:mx-4 font-mono '>Contact Us</li></Link>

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