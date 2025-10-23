import { Star } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router';

const Book = ({ book }) => {
    const { bookName, bookId, author, image, category, rating, tags } = book;
    return (
        <Link to={`/bookDetails/${bookId}`}>
            <div className="card bg-base-100 w-96 shadow-sm flex pt-6">
                <figure className=' bg-[#F3F3F3] w-[326px] h-[230px] rounded-xl mx-auto'>
                    <img className='w-[125px] p-2'
                        src={image}
                        alt="Shoes" />
                </figure>
                <div className="card-body">
                    <div className='flex gap-4'>
                        {
                            tags.map((tag, index) => <button key={index} className='btn btn-sm rounded-3xl shadow-none border-none bg-[#F3F3F3] text-[#23BE0A]'>{tag}</button>)
                        }
                    </div>
                    <h2 className="card-title text-2xl font-semibold">{bookName}</h2>
                    <h2 className="text-base font-medium">By : {author}</h2>
                    <span className='border-t border-[#d2cfcf] border-dashed'></span>

                    <div className="card-actions justify-end">
                        <div className="badge">{category}</div>
                        <div className="badge">{rating}
                            <Star size={16}></Star>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default Book;