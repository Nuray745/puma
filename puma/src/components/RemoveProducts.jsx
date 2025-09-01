import React from 'react';
import { IoMdClose } from 'react-icons/io';

const RemoveProducts = ({ isOpen, onClose, onConfirm, item }) => {
  if (!isOpen || !item) return null;

  const image =
    item.colors?.find(c => c.value === item.selectedColor)?.images?.[0] ||
    item.variations?.[0]?.images?.[0]?.href ||
    '/assets/placeholder.png';

  const colorLabel =
    item.colors?.find(c => c.value === item.selectedColor)?.label ||
    item.selectedColor;

  return (
    <div className="fixed inset-0 bg-[rgba(0,0,0,0.6)] flex justify-center items-center z-50 px-4">
      <div className="bg-white rounded-lg w-full max-w-lg relative px-4 py-6 sm:px-6 sm:py-8">
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-2xl cursor-pointer text-gray-700 hover:text-black"
        >
          <IoMdClose />
        </button>

        <h2 className="text-lg sm:text-xl font-medium text-center mt-4 mb-6">
          Are you sure you want to remove this item?
        </h2>

        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 border border-gray-200 p-4 rounded-md">
          <div className="w-32 h-32 flex-shrink-0 bg-white border">
            <img
              src={image}
              alt={item.name}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="flex-1 text-sm text-center sm:text-left">
            <p className="text-gray-400 font-medium mb-1">#{item.id}</p>
            <p className="text-black font-semibold text-base">{item.name}</p>
            <p className="text-gray-600 mb-1">{colorLabel}</p>
            <p>
              <span className="font-semibold">SIZE:</span> {item.size}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between gap-4 mt-8">
          <button
            onClick={onConfirm}
            className="bg-black text-white py-2 px-18 font-semibold cursor-pointer hover:bg-gray-900 rounded w-full sm:w-auto"
          >
            REMOVE
          </button>
          <button
            onClick={onClose}
            className="bg-white border border-black cursor-pointer text-black py-2 px-18 font-semibold hover:bg-gray-100 rounded w-full sm:w-auto"
          >
            CANCEL
          </button>
        </div>
      </div>
    </div>
  );
};

export default RemoveProducts;
