import React from 'react';
import { FaRegRegistered } from "react-icons/fa";
import { Link } from 'react-router';

const Doctor = ({ singeldoctor }) => {
    // console.log(singeldoctor);
    const { img, education, name, speciality, experience, registration_number, id } = singeldoctor;

    return (
        <div className=''>

            <div className="card bg-base-100 shadow-sm rounded-2xl  ">
                <figure className=' p-6'>
                    <img className='rounded-2xl shadow-xs w-full h-full '
                        src={img}
                        alt="Shoes" />
                </figure>
                <div className='flex items-center gap-2 px-6'>
                    <button className='btn px-6 border rounded-3xl text-[#09982F] bg-[#09982F1A]'>Available</button>
                    <button className='btn px-6 border rounded-3xl text-[#176AE5] bg-[#176AE51A]'>{experience} Experience</button>

                </div>
                <div className="card-body ml-2">
                    <h2 className="card-title">{name}</h2>
                    <p>{education} - {speciality}</p>
                    <p className='border border-dashed border-gray-400'></p>
                    <h1 className='flex items-center gap-2'><FaRegRegistered size={16} /> Reg No : {registration_number}</h1>

                    <Link to={`/doctorDetails/${id}`}>
                        <div className="card-actions ">
                            <button className="btn text-[#176AE5] border border-[#176AE5] rounded-3xl w-full ">View Details</button>
                        </div>
                    </Link>
                </div>
            </div>


        </div>
    );
};

export default Doctor;