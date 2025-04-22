import React, { Suspense, useEffect, useState } from 'react';
import { data } from 'react-router';
import Doctor from '../Doctor/Doctor';

const Doctors = () => {
    const [allDoctors, setAllDoctors] = useState([]);
    useEffect(() => {
        fetch("doctordata.json")
            .then(res => res.json())
            .then(data => {
                setAllDoctors(data)
            })
    }, [])

    return (
        <div>
            <h1 className='text-2xl md:text-3xl font-bold text-center'>Our Best Doctors</h1>
            <p className='text-xs text-center px-8 md:px-44 pt-3 md:pt-5  '>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>

            <Suspense fallback={<span> loading.....</span>}>
                <div className=' grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-8 w-11/12 mx-auto py-10 place-items-center min-h-screen'>
                    {
                        allDoctors.map(singeldoctor => <Doctor key={singeldoctor.id} singeldoctor={singeldoctor}></Doctor>)
                    }

                </div>
            </Suspense>

        </div>
    );
};

export default Doctors;