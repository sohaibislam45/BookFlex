import React from 'react';
import bookpng from '../../assets/bookpng.png'
const Banner = () => {
    return (
        <div className="flex flex-col-reverse lg:flex-row items-center justify-around gap-10 px-20 py-10 bg-[#F3F3F3] my-10 rounded-3xl">
            <div className="w-full lg:w-1/2 text-center lg:text-left">
                <h1 className="text-4xl lg:text-6xl mb-6">Books to freshen up your bookshelf</h1>
                <button className="btn btn-lg text-white bg-[#23BE0A] border-none mt-10">Secondary</button>
            </div>

            <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
                <img className="w-[318px]" src={bookpng} alt="" />
            </div>
        </div>

    );
};

export default Banner;