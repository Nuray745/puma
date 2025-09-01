import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { IoClose } from "react-icons/io5";

const DetailsModal = ({ setFlag }) => {
  const basket = useSelector((state) => state.basket?.items || []);
  const totalCount = basket.reduce((sum, item) => sum + (item.count || 1), 0);
  const navigate = useNavigate();

  const lastItem = basket[basket.length - 1];

  useEffect(() => {
    const timer = setTimeout(() => {
      setFlag(false);
    }, 3000); 

    return () => clearTimeout(timer);
  }, [setFlag]);

  return (
    <>
      
      <div
        onClick={() => setFlag(false)}
        className="w-screen h-screen bg-black opacity-40 fixed inset-0 z-40"
      ></div>

      <div className="fixed bottom-1 left-0 right-0 w-full bg-green-900 text-white z-50 shadow-lg px-5 py-6 rounded-lg max-w-screen-md mx-auto">
        <div className="flex justify-between items-center mb-3">
          <p className="font-bold flex items-center gap-2">✓ ADDED TO CART</p>
          <IoClose
            onClick={() => setFlag(false)}
            className="text-2xl cursor-pointer hover:text-gray-300"
          />
        </div>

        {basket.length === 0 ? (
          <p className="text-center text-gray-200">Your cart is empty</p>
        ) : (
          <>
            <div className="flex gap-4 mb-4">
              <img
                src={
                  lastItem?.colors?.find(c => c.value === lastItem.selectedColor)?.images?.[0] ||
                  lastItem?.variations?.[0]?.images?.[0]?.href ||
                  "/assets/placeholder.png"
                }
                alt={lastItem?.name || "Product"}
                className="w-16 h-16 object-contain bg-white rounded"
              />
              <div>
                <p className="font-semibold">{lastItem?.name}</p>
                <p className="text-sm">Color: {lastItem?.selectedColor}</p>
                <p className="text-sm">Size: {lastItem?.size}</p>
              </div>
            </div>

            <p className="text-sm mb-4">5+ PEOPLE HAVE THIS ITEM IN THEIR CART</p>

            <button
              onClick={() => {
                setFlag(false);
                navigate("/basket");
              }}
              className="w-full bg-white text-green-900 font-bold py-2 rounded hover:bg-gray-200 transition"
            >
              VIEW CART ({totalCount}) & CHECKOUT
            </button>
          </>
        )}
      </div>
    </>
  );
};

export default DetailsModal;
