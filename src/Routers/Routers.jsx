import React from 'react';

import {
    createBrowserRouter,
} from "react-router";
import Root from '../Root/Root';
import Home from '../Pages/Home/Home';
import Bookings from '../Pages/Bookings/Bookings';
import ErrorPage from '../Pages/ErrorPage/ErrorPage';
import Blogs from '../Pages/Blogs/Blogs';
import Contact from '../Pages/Contact/Contact'
import DoctorDetails from '../Pages/DoctorDetails/DoctorDetails';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';

export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        errorElement: (
            <>
                <Navbar></Navbar>
                <ErrorPage></ErrorPage>
                <Footer></Footer>
            </>
        ),

        children: [
            {
                index: true,
                path: "/",
                Component: Home,
            },
            {
                path: "/Bookings",
                Component: Bookings,
            },
            {
                path: "/Blogs",
                loader: (() => fetch("./questiondata.json")),
                Component: Blogs,
            },
            {
                path: "/doctorDetails/:id",
                loader: (() => fetch("./doctordata.json")),
                Component: DoctorDetails,
            }


        ]

    },
    {
        path: "/Contact",
        element: (
            <>
                <Navbar />
                <Contact></Contact>
            </>
        ),
    },


]);