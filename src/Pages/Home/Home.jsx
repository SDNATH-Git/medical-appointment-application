
import React, { Suspense, lazy } from 'react';
import ReactLoading from 'react-loading';


const Banner = lazy(() => import('../../components/Banner/Banner'));
const Doctors = lazy(() => import('../Doctors/Doctors'));
const Services = lazy(() => import('../Services/Services'));

const Home = () => {
    return (
        <div className='bg-[#EFEFEF]'>
            <Suspense fallback={
                <div className='flex justify-center items-center min-h-screen'>
                    <span className="loading loading-bars loading-xl"></span>
                </div>
            }>

                <Banner />
                <Doctors />
                <Services />
            </Suspense>
        </div >
    );
};

export default Home;


