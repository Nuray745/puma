import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { changeCount, remove } from "../store/basket.slice";
import { HiOutlinePencilSquare } from "react-icons/hi2";
import { FaRegTrashAlt } from "react-icons/fa";
import UpdateModal from "../components/UpdateModal";
import RemoveProducts from "../components/RemoveProducts";
import { TbTruckDelivery } from "react-icons/tb";
import { MdRefresh } from "react-icons/md";
import { IoCartOutline } from "react-icons/io5";

const Basket = () => {
  const basket = useSelector((state) => state.basket?.items || []);
  const dispatch = useDispatch();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const [isRemoveModalOpen, setIsRemoveModalOpen] = useState(false);
  const [selectedRemoveItem, setSelectedRemoveItem] = useState(null);

  useEffect(() => {
    localStorage.setItem("basket", JSON.stringify(basket));
  }, [basket]);

  const handleUpdateClick = (item) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const handleRemoveClick = (item) => {
    setSelectedRemoveItem(item);
    setIsRemoveModalOpen(true);
  };

  const handleConfirmRemove = () => {
    if (selectedRemoveItem) {
      dispatch(
        remove({
          id: selectedRemoveItem.id,
          size: selectedRemoveItem.size,
          selectedColor: selectedRemoveItem.selectedColor,
        })
      );
      setIsRemoveModalOpen(false);
      setSelectedRemoveItem(null);
    }
  };
  const totalCount = basket.reduce((sum, item) => sum + (item.count || 1), 0);


  const subtotal = basket.reduce((acc, item) => {
    const price = item.variations?.[0]?.productPrice?.price || 0;
    return acc + price * (item.count || 1);
  }, 0);

  return (
    <div className="max-w-[1400px] mx-auto mt-[90px] px-4 py-8">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6">
        MY SHOPPING CART{" "}
        <span className="text-gray-500 font-light">({totalCount})</span>
      </h2>

      {basket.length === 0 ? (
        <>
          <div className="flex mt-20 justify-center">
            <IoCartOutline className="text-[200px] text-gray-300" />
          </div>
          <p className="text-center text-[20px] md:text-[28px] font-bold py-10">
            Your Shopping Cart is Empty
          </p>
        </>

      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6">
          <ul className="space-y-6">
            {basket.map((item, index) => {
              const image =
                item.colors?.find((c) => c.value === item.selectedColor)
                  ?.images?.[0] ||
                item.variations?.[0]?.images?.[0]?.href ||
                "/assets/placeholder.png";

              const price = item.variations?.[0]?.productPrice?.price || 0;

              return (
                <li
                  key={`${item.id}_${item.size}_${item.selectedColor}_${index}`}
                  className="border border-gray-300 px-3 sm:px-4 py-4 sm:py-6 rounded-[2px] flex flex-row gap-4 sm:gap-6 items-start"
                >
                  <img
                    src={image}
                    alt={item.name}
                    className="w-[120px] h-[110px] sm:w-[200px] sm:h-[180px] object-contain"
                  />

                  <div className="flex flex-col justify-between w-full">
                    <div>
                      <h3 className="font-semibold text-base sm:text-xl">
                        {item.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600">
                        <span className="font-semibold">Color:</span>{" "}
                        {item.selectedColor}
                      </p>
                      <p className="text-xs sm:text-sm text-gray-600">
                        <span className="font-semibold">Size:</span> {item.size}
                      </p>
                      <p className="text-xs sm:text-sm text-gray-600">
                        <span className="font-semibold">Style Number:</span>{" "}
                        {item.id || "—"}
                      </p>

                      <select
                        className="mt-2 w-[80px] border border-gray-300 rounded-[2px] px-2 py-1 text-xs sm:text-sm"
                        value={item.count || 1}
                        onChange={(e) =>
                          dispatch(
                            changeCount({
                              id: item.id,
                              size: item.size,
                              selectedColor: item.selectedColor,
                              count: Number(e.target.value),
                            })
                          )
                        }
                      >
                        {Array.from({ length: 12 }, (_, i) => i + 1).map(
                          (num) => (
                            <option key={num} value={num}>
                              {num}
                            </option>
                          )
                        )}
                      </select>
                    </div>

                    <div className="flex items-center justify-between mt-2 sm:mt-3">
                      <p className="text-base sm:text-xl font-semibold">
                        ${(price * (item.count || 1)).toFixed(2)}
                      </p>
                      <div className="flex gap-3 items-center">
                        <HiOutlinePencilSquare
                          onClick={() => handleUpdateClick(item)}
                          className="text-lg sm:text-2xl cursor-pointer"
                        />
                        <FaRegTrashAlt
                          onClick={() => handleRemoveClick(item)}
                          className="text-base sm:text-xl cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="p-4 sm:p-6 border border-gray-300 rounded-[2px] w-full lg:w-[550px] space-y-4">
            <div className="flex gap-3 justify-center items-center border border-gray-300 rounded-[2px] text-green-700 text-sm sm:text-base p-2 font-bold text-center">
              <TbTruckDelivery className="text-lg sm:text-xl" />
              YOU’VE EARNED FREE SHIPPING
            </div>

            <div className="flex justify-center items-center gap-3 border border-gray-200 p-3 text-sm sm:text-base text-gray-500 rounded text-center">
              <MdRefresh className="text-xl sm:text-2xl" />
              FREE RETURNS ON ALL QUALIFYING ORDERS.
            </div>

            <div>
              <label className="block text-lg sm:text-[20px] font-semibold mb-1">
                APPLY A PROMO CODE
              </label>
              <div className="flex flex-col sm:flex-row">
                <input
                  type="text"
                  placeholder="Enter a promo code"
                  className="flex-1 border border-gray-300 px-3 py-3 sm:py-5 text-sm rounded-t sm:rounded-l sm:rounded-t-none"
                />
                <button className="bg-gray-700 text-white px-5 py-3 sm:py-0 text-sm font-semibold rounded-b sm:rounded-r sm:rounded-b-none">
                  APPLY
                </button>
              </div>
            </div>

            <div className="border-t border-t-gray-300 pt-4 text-sm space-y-1">
              <div className="flex text-gray-600 justify-between">
                <span>SUBTOTAL</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex text-gray-600 justify-between">
                <span>SHIPPING COSTS</span>
                <span className="text-green-600 font-medium">FREE</span>
              </div>
              <div className="flex text-gray-600 justify-between">
                <span>ESTIMATED SALES TAX</span>
                <span>—</span>
              </div>
            </div>

            <div className="flex justify-between text-base sm:text-lg font-bold pt-2">
              <span>ESTIMATED TOTAL</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <button className="w-full bg-black text-white py-3 sm:py-4 mt-4 rounded text-sm font-bold">
              CHECKOUT
            </button>
          </div>
        </div>
      )}

      {isModalOpen && (
        <UpdateModal
          item={selectedItem}
          onClose={() => setIsModalOpen(false)}
        />
      )}

      <RemoveProducts
        isOpen={isRemoveModalOpen}
        onClose={() => setIsRemoveModalOpen(false)}
        onConfirm={handleConfirmRemove}
        item={selectedRemoveItem}
      />
    </div>
  );
};

export default Basket;
