// import React from 'react';
// import Doctor from '../../assets/success-doctor.png';
// import Review from '../../assets/success-review.png';
// import Patients from '../../assets/success-patients.png';
// import staffs from '../../assets/success-staffs.png';

// const Services = () => {
//     return (
//         <div className='w-11/12 mx-auto'>
//             <div>
//                 <h1 className='text-xl md:text-3xl font-bold text-center p-4 mt-6'>We Provide Best Medical Services</h1>
//                 <p className=' md:px-20  text-center'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. </p>
//             </div>

//             <div className='grid grid-cols-2 md:grid-cols-4 gap-2 py-8'>

//                 <div className='bg-white p-6 md:p-10 rounded-2xl shadow-xs space-y-3'>
//                     <img src={Doctor} alt="" />
//                     <h1 className='text-5xl font-bold'>199+</h1>
//                     <p >Total Doctors</p>
//                 </div>
//                 <div className='bg-white p-6 md:p-10 rounded-2xl shadow-xs space-y-3'>
//                     <img src={Review} alt="" />
//                     <h1 className='text-5xl font-bold'>467+</h1>
//                     <p >Total Reviews</p>
//                 </div>
//                 <div className='bg-white p-6 md:p-10 rounded-2xl shadow-xs space-y-3'>
//                     <img src={Patients} alt="" />
//                     <h1 className='text-5xl font-bold'>1900+</h1>
//                     <p >Total Patients</p>
//                 </div>
//                 <div className='bg-white p-6 md:p-10 rounded-2xl shadow-xs space-y-3'>
//                     <img src={staffs} alt="" />
//                     <h1 className='text-5xl font-bold'>300+</h1>
//                     <p >Total Stuffs</p>
//                 </div>
//             </div>

//         </div>
//     );
// };

// export default Services;


import React from 'react';
import CountUp from 'react-countup';
import Doctor from '../../assets/success-doctor.png';
import Review from '../../assets/success-review.png';
import Patients from '../../assets/success-patients.png';
import staffs from '../../assets/success-staffs.png';

const Services = () => {
    return (
        <div className='w-11/12 mx-auto'>
            <div>
                <h1 className='text-xl md:text-3xl font-bold text-center p-4 mt-6'>We Provide Best Medical Services</h1>
                <p className='md:px-20 text-center'>
                    Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.
                </p>
            </div>

            <div className='grid grid-cols-2 md:grid-cols-4 gap-2 py-8'>

                <div className='bg-white p-6 md:p-10 rounded-2xl shadow-xs space-y-3 text-center'>
                    <img src={Doctor} alt="Doctors" className="mx-auto" />
                    <h1 className='text-5xl font-bold'>
                        <CountUp end={199} duration={2} enableScrollSpy scrollSpyDelay={100} />+
                    </h1>
                    <p>Total Doctors</p>
                </div>

                <div className='bg-white p-6 md:p-10 rounded-2xl shadow-xs space-y-3 text-center'>
                    <img src={Review} alt="Reviews" className="mx-auto" />
                    <h1 className='text-5xl font-bold'>
                        <CountUp end={467} duration={2} enableScrollSpy scrollSpyDelay={100} />+
                    </h1>
                    <p>Total Reviews</p>
                </div>

                <div className='bg-white p-6 md:p-10 rounded-2xl shadow-xs space-y-3 text-center'>
                    <img src={Patients} alt="Patients" className="mx-auto" />
                    <h1 className='text-5xl font-bold'>
                        <CountUp end={1900} duration={2.5} enableScrollSpy scrollSpyDelay={100} />+
                    </h1>
                    <p>Total Patients</p>
                </div>

                <div className='bg-white p-6 md:p-10 rounded-2xl shadow-xs space-y-3 text-center'>
                    <img src={staffs} alt="Staffs" className="mx-auto" />
                    <h1 className='text-5xl font-bold'>
                        <CountUp end={300} duration={2} enableScrollSpy scrollSpyDelay={100} />+
                    </h1>
                    <p>Total Staffs</p>
                </div>

            </div>
        </div>
    );
};

export default Services;

