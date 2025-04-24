import React from 'react';
import { MdOutlineDateRange } from "react-icons/md";

const Blog = ({ blog }) => {
    console.log(blog);
    const { id, question, answer, date } = blog;
    return (
        <div className='pb-10'>
            <div className='w-11/12 mx-auto rounded-3xl shadow-xs p-6 bg-white  '>
                <h1 className='text-xl font-bold '>{question}</h1>
                <p className='border border-dashed border-gray-400 my-3'></p>
                <h2 className='font-bold text-blue-500'>Answer :</h2>
                <p>{answer}</p>
                <p className='border border-dashed border-gray-400 my-4'></p>
                <h3 className='flex items-center gap-2'><MdOutlineDateRange /> Added at {date}</h3>
            </div>

        </div>
    );
};

export default Blog;