import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import { HiOutlinePencilSquare } from 'react-icons/hi2';
import { FaRegTrashAlt } from 'react-icons/fa';
import { FiHeart } from 'react-icons/fi';

import { add } from '../store/basket.slice';
import { removeFromWishlist } from '../store/wishlist.slice';
import BasketModal from '../components/BasketModal';
import UpdateWishlist from '../components/UpdateWishlist';
import RemoveProducts from '../components/RemoveProducts';
import DetailsModal from '../components/DetailsModal';

const Wishlist = () => {
  const wishlist = useSelector(state => state.wishlist.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showBasket, setShowBasket] = useState(false);
  const [wishlistmodal, setWishListModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) navigate('/login');
  }, [navigate]);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const handleAddToBasket = (item) => {
    dispatch(add(item));
    setShowBasket(true);
  };

  const handleRemove = (item) => {
    dispatch(removeFromWishlist({ id: item.id, size: item.size, selectedColor: item.selectedColor }));
  };

  const handleUpdateClick = (item) => {
    setSelectedItem(item);
    setWishListModal(true);
  };

  const handleDeleteClick = (item) => {
    setItemToDelete(item);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (itemToDelete) {
      handleRemove(itemToDelete);
      setItemToDelete(null);
      setDeleteModalOpen(false);
    }
  };

  return (
    <div className="max-w-[1000px] mx-auto mt-[130px] px-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">MY WISHLIST</h1>
        <span className="text-gray-600">{wishlist.length} items</span>
      </div>

      {wishlist.length === 0 ? (
        <div className="flex flex-col border border-gray-300 items-center justify-center h-[450px] rounded text-center text-gray-600">
          <FiHeart className="h-20 w-20 text-gray-300 mb-4" />
          <p className="text-xl font-semibold">Your Wishlist is Empty</p>
        </div>
      ) : (
        wishlist.map(item => (
          <div
            key={`${item.id}_${item.size}_${item.selectedColor}`}
            className="border border-gray-300 rounded-lg mb-8 p-4 shadow-sm"
          >
            <div className="flex flex-col md:flex-row gap-6">
              <div className="relative w-full h-[300px] md:w-[200px]  md:h-auto shrink-0">
                <img
                  src={
                    item.colors?.find(c => c.value === item.selectedColor)?.images?.[0] ||
                    item.variations?.[0]?.images?.[0]?.href ||
                    '/assets/placeholder.png'
                  }
                  alt={item.name}
                  className="w-full h-full object-cover rounded-md"
                />
                <span className="absolute bottom-2 left-2 text-xs text-green-600 font-semibold bg-white border border-green-500 px-2 py-1 rounded flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-600 rounded-full inline-block" /> IN STOCK
                </span>
              </div>

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-semibold">{item.name}</h2>
                  <p className="text-sm mt-2"><span className="font-bold">Color:</span> {item.selectedColor}</p>
                  <p className="text-sm"><span className="font-bold">Size:</span> {item.size}</p>
                  <p className="text-sm"><span className="font-bold">Price:</span> ${item.variations?.[0]?.productPrice?.price}</p>
                  <p className="text-sm"><span className="font-bold">Style Number:</span> {item.id}</p>
                </div>

                <div className="flex flex-col gap-3 mt-4">
                  <div className="flex gap-4 text-xl text-gray-900">
                    <HiOutlinePencilSquare
                      onClick={() => handleUpdateClick(item)}
                      className="cursor-pointer text-3xl hover:text-black"
                      title="Update item"
                    />
                    <button
                      onClick={() => handleDeleteClick(item)}
                      title="Remove"
                      className="text-2xl hover:text-black"
                    >
                      <FaRegTrashAlt className='cursor-pointer' />
                    </button>
                  </div>

                  <button
                    onClick={() => handleAddToBasket(item)}
                    className="bg-black cursor-pointer text-white w-full py-2 px-4 font-semibold tracking-wider hover:bg-gray-800 self-start rounded"
                  >
                    ADD TO CART
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))
      )}

      
      {showBasket && (
        window.innerWidth < 768
          ? <DetailsModal setFlag={setShowBasket} />
          : <BasketModal setFlag={setShowBasket} />
      )}
      {wishlistmodal && selectedItem && (
        <UpdateWishlist
          isOpen={wishlistmodal}
          onClose={() => setWishListModal(false)}
          item={selectedItem}
        />
      )}
      {deleteModalOpen && itemToDelete && (
        <RemoveProducts
          isOpen={deleteModalOpen}
          onClose={() => setDeleteModalOpen(false)}
          onConfirm={confirmDelete}
          item={itemToDelete}
        />
      )}
    </div>
  );
};

export default Wishlist;
