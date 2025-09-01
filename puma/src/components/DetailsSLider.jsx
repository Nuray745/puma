import React, { useEffect, useRef, useState } from 'react';
import { getProduct } from '../service';
import { useNavigate } from 'react-router';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const DetailsSlider = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProduct();
      setProducts(data);
    };
    fetchProducts();
  }, []);

  const handleClick = (productId) => {
    navigate(`/details/${productId}`);
  };

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
  };

  return (
    <div className="relative">
      <h2 className="text-2xl font-bold mb-6 mt-70">YOU MAY ALSO LIKE</h2>

      <button
        onClick={scrollLeft}
        className="absolute left-2 top-[55%] transform -translate-y-1/2 z-10 bg-black shadow-md rounded-full p-2"
      >
        <FaChevronLeft size={10} className='text-white' />
      </button>

      <button
        onClick={scrollRight}
        className="absolute right-2 top-[55%] transform -translate-y-1/2 z-10 bg-black shadow-md rounded-full p-2"
      >
        <FaChevronRight size={10} className='text-white' />
      </button>

      <div
        ref={scrollRef}
        className="px-4 py-10 overflow-x-auto scrollbar-thin scrollbar-thumb-black scrollbar-track-gray-200"
      >
        <div className="flex gap-6 w-full">
          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => handleClick(product.id)}
              className="min-w-[250px] max-w-[250px] cursor-pointer flex-shrink-0 shadow hover:shadow-lg transition-shadow duration-300 rounded overflow-hidden"
            >
              <div className="h-[250px] w-full">
                <img
                  src={product.variations?.[0]?.images?.[0]?.href || "/assets/placeholder.png"}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3 flex flex-col justify-between h-[110px]">
                <div>
                  <div className="text-xs text-gray-500 mb-1">
                    {product.colors?.length || 0} COLOR
                  </div>
                  <h3 className="text-sm font-semibold leading-tight">{product.name}</h3>
                </div>

                <div className="mt-auto">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold">
                      {
                        [...new Set(product.variations?.map(item => item.productPrice?.price))].join(" / ")
                      } $
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DetailsSlider;
