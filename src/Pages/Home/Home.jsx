import React from 'react';
import Banner from '../../components/Banner/Banner';
import Doctors from '../Doctors/Doctors';
import Services from '../Services/Services';

const Home = () => {
    return (
        <div className='bg-[#EFEFEF]'>
            <Banner></Banner>
            <Doctors></Doctors>
            <Services></Services>

        </div>
    );
};

export default Home;