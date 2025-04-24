import React, { Suspense } from 'react';
import { useLoaderData } from 'react-router';
import Blog from '../Blog/Blog';

const Blogs = () => {
    const BlogsData = useLoaderData();
    console.log(BlogsData);
    return (
        <div className='bg-[#EFEFEF]'>
            <h1 className='text-4xl font-bold text-center py-4'>Blogs</h1>
            <p className='text-center px-6 md:px-24 pb-6'>Lets explore some basic concept that will make you a good Developer</p>

            <Suspense fallback={<span>Loading......</span>}>
                {
                    BlogsData.map(blog => <Blog key={blog.id} blog={blog}></Blog>)
                }

            </Suspense>


        </div>
    );
};

export default Blogs;