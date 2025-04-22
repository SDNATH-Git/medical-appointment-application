import React from 'react';

const Doctor = ({ singeldoctor }) => {
    console.log(singeldoctor);
    const { img, } = singeldoctor;

    return (
        <div>

            <div className="card bg-base-100 w-96 shadow-sm rounded-2xl">
                <figure className=' p-6'>

                    <img className='rounded-2xl shadow-xs w-full h-full object-cover'
                        src={img}
                        alt="Shoes" />

                </figure>
                <div className="card-body">
                    <h2 className="card-title">Card Title</h2>
                    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                    <div className="card-actions justify-end">
                        <button className="btn btn-primary">Buy Now</button>
                    </div>
                </div>
            </div>



        </div>
    );
};

export default Doctor;