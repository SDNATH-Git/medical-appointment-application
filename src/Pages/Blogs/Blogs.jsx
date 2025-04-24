import React, { Suspense, lazy } from 'react';
import { useLoaderData } from 'react-router';
const Blog = lazy(() => import('../Blog/Blog'));

const Blogs = () => {
    const BlogsData = useLoaderData();

    return (
        <div className='bg-[#EFEFEF]'>


            <Suspense fallback={
                <div className='flex justify-center items-center min-h-screen'>
                    <span className="loading loading-bars loading-xl"></span>
                </div>
            }>
                <h1 className='text-4xl font-bold text-center py-4'>Blogs</h1>
                <p className='text-center px-6 md:px-24 pb-6'>Lets explore some basic concept that will make you a good Developer</p>

                {
                    BlogsData.map(blog => <Blog key={blog.id} blog={blog}></Blog>)
                }

            </Suspense>


        </div>
    );
};

export default Blogs;