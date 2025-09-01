import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { updateWishlistItem } from "../store/wishlist.slice";

const UpdateWishlistModal = ({ item, onClose }) => {
  const dispatch = useDispatch();

  if (!item) return null;

  const [selectedSize, setSelectedSize] = useState(item.size || "");
  const [selectedColor, setSelectedColor] = useState(item.selectedColor || "");

  const sizeOptions = item.productMeasurements?.metric
    ?.slice(1)
    ?.filter((row) => parseInt(row.at(-1)) > 0)
    ?.map((row) => row[0]);

  const colorOptions = item.colors?.map((c) => ({
    value: c.value,
    name: c.name,
    image: c.images?.[0] || "/default-color.png", 
  }));

  const handleUpdate = () => {
    if (!selectedSize || !selectedColor) {
      alert("Ölçü və rəng seçilməlidir");
      return;
    }

    dispatch(
      updateWishlistItem({
        id: item.id,
        oldSize: item.size,
        oldColor: item.selectedColor,
        newSize: selectedSize,
        newColor: selectedColor,
      })
    );

    onClose();
  };

  return (
    <div  className="fixed inset-0 bg-[rgba(0,0,0,0.6)] flex justify-center items-center z-50 px-4">
      <div className="bg-white p-6 rounded-md w-full max-w-md max-h-[90vh] overflow-auto">
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-gray-500">#{item.id}</p>
          </div>
          <button onClick={onClose} className="text-xl cursor-pointer">
            ✕
          </button>
        </div>
        <h3 className="text-[20px] md:text-[28px] font-bold">{item.name}</h3>


        <div className="mb-4">

          <div className="flex gap-2 flex-wrap">
            {colorOptions?.map((color) => (
              <img
                key={color.value}
                src={color.image}
                alt={color.name}
                title={color.name}
                onClick={() => setSelectedColor(color.value)}
                className={`w-17 h-17 object-cover mt-5 mb-4 cursor-pointer border-2 rounded ${selectedColor === color.value
                  ? "border-black"
                  : "border-gray-300"
                  }`}
                onError={(e) => (e.currentTarget.src = "/default-color.png")}
              />
            ))}
          </div>
        </div>

        <div className="mb-4">
          <p className="text-[20px]  font-semibold mb-3">Select Size</p>
          <div className="flex gap-2 flex-wrap">
            {sizeOptions?.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`border px-4 py-2 cursor-pointer rounded ${selectedSize === size ? "bg-black text-white" : ""
                  }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleUpdate}
          className="w-full mt-5 py-2 bg-black cursor-pointer text-white rounded"
        >
          Update Item
        </button>
      </div>
    </div>
  );
};

export default UpdateWishlistModal;
