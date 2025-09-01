import React, { useState } from 'react';
import { useNavigate } from 'react-router';

const SearchModal = ({ setValue, setSearch, item }) => {
    const { id, name, variations } = item;
    const navigate = useNavigate();

    const handleClick = () => {
        setValue('');
        setSearch(false); 
        navigate(`/details/${id}`);
    };
    const image = variations?.[0]?.images?.[0]?.href;
    const price = variations?.[0]?.productPrice?.price || '';

    return (
        <div onClick={handleClick} className='py-2 cursor-pointer hover:bg-gray-200 px-4 my-3 flex gap-4 w-full overflow-x-hidden items-center'>
            <img src={image} alt={name} className='w-16 h-16 object-contain' />
            <div>
                <h3 className='font-semibold'>{name}</h3>
                <p className='text-sm text-gray-600'>{price} $</p>
            </div>
        </div>
    );
};

export default SearchModal;
