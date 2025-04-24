
import React, { Suspense, useEffect, useState } from 'react';
import Doctor from '../Doctor/Doctor';

const Doctors = () => {
    const [allDoctors, setAllDoctors] = useState([]);
    const [showAll, setShowAll] = useState(false);

    useEffect(() => {
        fetch("doctordata.json")
            .then(res => res.json())
            .then(data => {
                setAllDoctors(data)
            })
    }, [])

    const displayedDoctors = showAll ? allDoctors : allDoctors.slice(0, 6);

    return (
        <div>
            <h1 className='text-2xl md:text-3xl font-bold text-center'>Our Best Doctors</h1>
            <p className='text-xs text-center px-8 md:px-44 pt-3 md:pt-5'>
                Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.
                Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
            </p>

            <Suspense fallback={<span> loading.....</span>}>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-8 w-11/12 mx-auto py-10 place-items-center min-h-screen'>
                    {
                        displayedDoctors.map(doctor => (
                            <Doctor key={doctor.id} singeldoctor={doctor} />
                        ))
                    }
                </div>

                {!showAll && (
                    <div className='p-4 text-center'>
                        <button
                            className='btn bg-[#176AE5] text-white rounded-3xl py-4 px-8'
                            onClick={() => setShowAll(true)}
                        >
                            View All Doctors
                        </button>
                    </div>
                )}
            </Suspense>
        </div>
    );
};

export default Doctors;
