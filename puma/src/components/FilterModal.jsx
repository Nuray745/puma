import { useState } from "react";
import { IoClose, IoChevronDown, IoChevronUp } from "react-icons/io5";
import { Range } from "react-range";

const FilterModal = ({
  setFlag,
  selectedSize,
  setSelectedSize,
  setMaxPrice,
  maxPrice,
  setMinPrice,
  minPrice,
  sortedProductsLength,
}) => {
  const sizeOptions = [
    "1", "1.5", "2", "2.5", "3", "3.5", "4", "4.5", "5", "5.5", "6", "6.5", "7",
    "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "13.5",
    "14", "XS", "S", "M", "L", "XL", "XXL"
  ];

  const [sizeOpen, setSizeOpen] = useState(false);
  const [priceOpen, setPriceOpen] = useState(false);

  const STEP = 1;
  const MIN = 0;
  const MAX = 500;

  const [values, setValues] = useState([
    Math.min(minPrice || 23, MAX),
    Math.min(maxPrice || 450, MAX)
  ]);

  const toggleSelectSize = (item) => {
    if (selectedSize.includes(item)) {
      setSelectedSize(selectedSize.filter((i) => i !== item));
    } else {
      setSelectedSize([...selectedSize, item]);
    }
  };

  const handlePriceChange = (vals) => {
    const limitedVals = [
      Math.min(Math.max(vals[0], MIN), MAX),
      Math.min(Math.max(vals[1], MIN), MAX),
    ];
    setValues(limitedVals);
    setMinPrice(limitedVals[0]);
    setMaxPrice(limitedVals[1]);
  };

  return (
    <div className="bg-white h-full shadow-lg flex flex-col p-4">
      <div className="flex items-center justify-between border-b border-b-gray-300 pb-7 mb-4 mt-5">
        <h2 className="text-lg font-bold">PRODUCT FILTERS</h2>
        <button onClick={() => setFlag(false)}>
          <IoClose size={24} className="cursor-pointer" />
        </button>
      </div>

      <div
        className={`transition-all duration-300 ${
          sizeOpen
            ? "pb-4 border-b border-gray-300"
            : "border-b border-gray-300 pb-3"
        }`}
      >
        <div
          className="flex justify-between items-center cursor-pointer py-2"
          onClick={() => setSizeOpen(!sizeOpen)}
        >
          <h3 className="text-[18px] ">Size</h3>
          {sizeOpen ? (
            <IoChevronUp className="text-xl" />
          ) : (
            <IoChevronDown className="text-xl" />
          )}
        </div>

        {sizeOpen && (
          <div className="mt-2 ml-2 grid gap-2 grid-cols-4 sm:grid-cols-4 md:grid-cols-6">
            {sizeOptions.map((item, index) => (
              <button
                key={index}
                type="button"
                onClick={() => toggleSelectSize(item)}
                className={`border px-3 py-1 rounded text-sm transition 
                  ${
                    selectedSize.includes(item)
                      ? "bg-black text-white"
                      : "bg-white text-black border-gray-400 hover:bg-black hover:text-white"
                  }`}
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>

      <div
        className={`transition-all duration-300 ${
          priceOpen
            ? "pb-4 border-b border-gray-300"
            : "border-b border-gray-300 pb-3 pt-3"
        }`}
      >
        <div
          className="flex justify-between items-center cursor-pointer py-2"
          onClick={() => setPriceOpen(!priceOpen)}
        >
          <h3 className="text-[18px]">Price</h3>
          {priceOpen ? (
            <IoChevronUp className="text-xl" />
          ) : (
            <IoChevronDown className="text-xl" />
          )}
        </div>

        {priceOpen && (
          <div className="mt-2 ml-2 flex flex-col gap-4">
            <div className="flex gap-4 items-center">
              <div className="flex flex-col flex-1">
                <label className="text-xs font-semibold text-gray-500">
                  FROM
                </label>
                <div className="flex items-center border rounded px-2">
                  <span className="text-gray-500 mr-1">$</span>
                  <input
                    type="number"
                    min={MIN}
                    max={MAX}
                    value={values[0]}
                    onChange={(e) =>
                      handlePriceChange([+e.target.value, values[1]])
                    }
                    className="p-1 w-full outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col flex-1">
                <label className="text-xs font-semibold text-gray-500">
                  TO
                </label>
                <div className="flex items-center border rounded px-2">
                  <span className="text-gray-500 mr-1">$</span>
                  <input
                    type="number"
                    min={MIN}
                    max={MAX}
                    value={values[1]}
                    onChange={(e) =>
                      handlePriceChange([values[0], +e.target.value])
                    }
                    className="p-1 w-full outline-none"
                  />
                </div>
              </div>
            </div>

            <Range
              values={values}
              step={STEP}
              min={MIN}
              max={MAX}
              onChange={handlePriceChange}
              renderTrack={({ props, children }) => (
                <div
                  {...props}
                  className="h-[4px] w-full bg-gray-300 rounded relative"
                >
                  <div
                    className="absolute h-[4px] bg-black rounded"
                    style={{
                      left: `${((values[0] - MIN) / (MAX - MIN)) * 100}%`,
                      right: `${100 - ((values[1] - MIN) / (MAX - MIN)) * 100}%`,
                    }}
                  />
                  {children}
                </div>
              )}
              renderThumb={({ props }) => (
                <div
                  {...props}
                  className="h-5 w-5 bg-black rounded-full cursor-pointer"
                />
              )}
            />
          </div>
        )}
      </div>

      <div className="mt-auto">
        <button
          onClick={() => setFlag(false)}
          className="bg-black text-white font-bold py-2 px-4 rounded w-full"
        >
          SHOW {sortedProductsLength} PRODUCTS
        </button>
      </div>
    </div>
  );
};

export default FilterModal;
