import React from 'react';
import Logoimg from "../../assets/logo.png";
import { Link } from 'react-router';

const Navbar = () => {
    const Links = <>
        <Link to='/'><li className='mx-4 font-medium'>Home</li></Link>
        <Link to='/Bookings'><li className='mx-4 font-medium'>My-Bookings</li></Link>
        <Link to='/Blogs'><li className='mx-4 font-medium'>Blogs</li></Link>
        <Link to='/Contact'><li className='mx-4 font-medium'>Contact Us</li></Link>

    </>

    return (
        <div className='bg-[#EFEFEF]'>

            <div className="navbar w-11/12 mx-auto">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden bg-[#EFEFEF]">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {Links}
                        </ul>
                    </div>

                    <div className='flex items-center gap-2 '>
                        <img className='w-10 h-10' src={Logoimg} alt="" />
                        <h1 className='text-2xl md:text-3xl font-bold'>Phudu</h1>
                    </div>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {Links}
                    </ul>
                </div>
                <div className="navbar-end">
                    <a className="btn bg-[#176AE5] text-white  font-bold px-5 rounded-3xl">Emergency</a>
                </div>
            </div>



        </div>
    );
};

export default Navbar;