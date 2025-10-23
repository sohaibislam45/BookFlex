import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const BookDetails = () => {
    const { id } = useParams();
    const bookId = parseInt(id);

    const data = useLoaderData();
    const book = data.find(b => b.bookId === bookId);
    const { image, bookName, author, category, review, tags, totalPages, publisher, yearOfPublishing, rating } = book;
    return (
        <div className='flex justify-center gap-20 p-5'>
            <div className='bg-[#F3F3F3] p-20 rounded-3xl'>
                <img className='shadow-3xl' src={image} alt="" />
            </div>
            <div className='w-full p-5'>
                <h1 className='text-4xl font-semibold mb-5'>{bookName}</h1>
                <h3 className='text-xl font-semibold text-[#131313cc]'>By : {author}</h3>
                <div className="divider mb-0"></div>
                <div className='text-xl text-[#131313cc] text-center'>{category}</div>
                <div className="divider mt-0"></div>
                <p className='text-[#131313B3]'><span className='font-bold text-black'>Review : </span>{review}</p>
                <div className='mt-3 flex gap-3'>
                    <h1 className='font-bold mr-4'>Tag : </h1>
                    {
                        tags.map((t, index) => <button key={index} className='btn btn-sm bg-[#F3F3F3] text-green-500 border-none shadow-none rounded-3xl px-7 font-semibold text-sm'>#{t}</button>)
                    }
                </div>
                <div className="divider"></div>
                <div className='flex gap-16'>
                    <div>
                        <div className='mb-4'><span className='text-[#131313B3]'>Number of Pages :</span> </div>
                        <div className='mb-4'><span className='text-[#131313B3]'>Publisher :</span> </div>
                        <div className='mb-4'><span className='text-[#131313B3]'>Year of Publishing :</span> </div>
                        <div className='mb-4'><span className='text-[#131313B3]'>Rating :</span> </div>
                    </div>
                    <div>
                        <div className='font-semibold mb-4'>{totalPages}</div>
                        <div className='font-semibold mb-4'>{publisher}</div>
                        <div className='font-semibold mb-4'>{yearOfPublishing}</div>
                        <div className='font-semibold mb-4'>{rating}</div>
                    </div>
                </div>
                <button className='btn mr-7 mt-5 bg-white'>Mark as Read</button>
                <button className='btn mt-5 bg-[#50b1c9] text-white'>Add to Wishlist</button>
                
            </div>
        </div>
    );
};

export default BookDetails;