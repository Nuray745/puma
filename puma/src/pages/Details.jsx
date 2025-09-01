import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { getProduct } from '../service';
import { useDispatch, useSelector } from 'react-redux';  
import { add } from '../store/basket.slice';
import BasketModal from '../components/BasketModal';
import DetailsModal from '../components/DetailsModal';
import { FaRegHeart, FaHeart, FaStar } from "react-icons/fa";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { addToWishlist, removeFromWishlist } from '../store/wishlist.slice';
import DetailsSlider from '../components/DetailsSLider';

const Details = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [size, setSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(null);
  const [images, setImages] = useState([]);
  const [mainImage, setMainImage] = useState(null);
  const [showBasket, setShowBasket] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const wishlist = useSelector(state => state.wishlist.items);  

  useEffect(() => {
    const fetchProduct = async () => {
      const allProducts = await getProduct();
      const foundProduct = allProducts.find(item => Number(item.id) === Number(id));
      setProduct(foundProduct);

      if (foundProduct?.colors?.length > 0) {
        const firstColor = foundProduct.colors[0];
        setSelectedColor(firstColor.value);
        setImages(firstColor.images);
        setMainImage(firstColor.images[0]);
      }
    };

    fetchProduct();
  }, [id]);

  if (!product) {
    return <div className="text-center py-10 text-gray-500">Loading or product not found...</div>;
  }

  const sizeOptions = product.productMeasurements?.metric
    ?.slice(1)
    ?.filter(row => parseInt(row.at(-1)) > 0)
    ?.map(row => row[0]);

  const handleColorClick = (color) => {
    setSelectedColor(color.value);
    setImages(color.images);
    setMainImage(color.images[0]);
  };

  const handleSizeClick = (sizeOption) => {
    setSize(sizeOption);
    if (sizeError) setSizeError(false);
  };

  const handleAdd = () => {
    if (!size) {
      setSizeError(true);
      return;
    }
    if (!selectedColor) {
      alert("Öncə rəng seçin!");
      return;
    }
    setSizeError(false);
    dispatch(add({ ...product, size, selectedColor }));
    setShowBasket(true);
  };

  const isWishlisted = wishlist.some(item =>
    item.id === product.id &&
    item.size === size &&
    item.selectedColor === selectedColor
  );

  const handleWishlist = () => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
      navigate('/login');
      return;
    }
    if (!size) {
      setSizeError(true);
      return;
    }
    if (!selectedColor) {
      alert("Öncə rəng seçin!");
      return;
    }
    setSizeError(false);

    if (isWishlisted) {
      dispatch(removeFromWishlist({ ...product, size, selectedColor }));
    } else {
      dispatch(addToWishlist({ ...product, size, selectedColor }));
    }
  };

  return (
    <div className="max-w-[1500px] mx-auto mt-[90px] px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-8">
          <div className="block sm:hidden flex gap-4 overflow-x-auto scrollbar-hide pb-4">
            {images?.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`thumb-${i}`}
                onClick={() => setMainImage(img)}
                className="min-w-[370px] h-[350px] object-cover rounded cursor-pointer transition"
              />
            ))}
          </div>
          <div className="hidden sm:block lg:hidden">
            {mainImage && (
              <div className="w-full mb-4">
                <img
                  src={mainImage}
                  alt="Main"
                  className="w-full h-[460px] object-cover rounded"
                />
              </div>
            )}
            <div className="grid grid-cols-2 gap-2">
              {images?.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`thumb-${i}`}
                  onClick={() => setMainImage(img)}
                  className="w-full h-[300px] object-cover rounded cursor-pointer transition"
                />
              ))}
            </div>
          </div>
          <div className="hidden lg:grid grid-cols-2 gap-2">
            {images?.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`thumb-${i}`}
                onClick={() => setMainImage(img)}
                className="w-full h-[460px] object-cover cursor-pointer transition"
              />
            ))}
          </div>
        </div>

        <div className="md:col-span-4">
          <div className="sticky top-[120px] max-h-[calc(120vh-140px)] pr-2">
            <h2 className="text-[28px] font-bold mb-2">{product.name}</h2>

            <div className='flex gap-1 text-xl mb-3'>
              <FaStar /><FaStar /><FaStar /><FaStar /><FaRegStarHalfStroke />
            </div>

            <div className="flex gap-2 mb-4">
              {product.badges?.map((badge, i) => (
                <span key={i} className="bg-black text-white text-xs px-2 py-1 rounded">
                  {badge.label}
                </span>
              ))}
            </div>

            <div className="text-2xl font-extrabold mb-2 text-gray-800">
              $ {[...new Set(product.variations?.map(item => item.productPrice?.price))].join(' / ')}.00
            </div>

            <div className='text-sm text-gray-700 mb-8'>
              <p>
                Or 4 payments of $ 22.50
                <span className='border border-gray-400 px-1 py-0.5 mx-1 text-sm'>afterpay</span>
                or
                <span className='border border-gray-400 px-1 py-0.5 ml-1 text-sm'>Klarna</span>
              </p>
            </div>

            <div className="mb-4">
              <p className='text-[25px] font-extrabold mb-2'>Color</p>
              <p className='text-[#191919] text-[14px] uppercase mb-5'>{selectedColor}</p>
              <div className="flex gap-2 pb-8 border-b border-b-gray-300">
                {product.colors?.map(color => (
                  <img
                    key={color.value}
                    src={color.images?.[0]}
                    alt={color.name}
                    onClick={() => handleColorClick(color)}
                    className={`w-15 h-15 object-cover border-2 cursor-pointer ${selectedColor === color.value ? 'border-black' : 'border-none'}`}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {sizeOptions?.length > 0 && (
              <div className="mb-6">
                <p className="text-2xl font-bold mb-4">Select Fit</p>
                <div className="border-b border-b-gray-300 pb-10">
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:hidden gap-2">
                    {sizeOptions.map(sizeOption => (
                      <button
                        key={sizeOption}
                        onClick={() => handleSizeClick(sizeOption)}
                        className={`border py-3 px-4 border-gray-300 transition text-sm sm:text-base ${size === sizeOption ? 'bg-black text-white' : 'hover:bg-black hover:text-white'}`}
                      >
                        {sizeOption}
                      </button>
                    ))}
                  </div>

                  <div className="hidden md:block lg:hidden overflow-x-auto">
                    <div className="flex gap-2 w-max">
                      {sizeOptions.map(sizeOption => (
                        <button
                          key={sizeOption}
                          onClick={() => handleSizeClick(sizeOption)}
                          className={`border py-3 px-4 border-gray-300 transition text-sm md:text-base whitespace-nowrap ${size === sizeOption ? 'bg-black text-white' : 'hover:bg-black hover:text-white'}`}
                        >
                          {sizeOption}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="hidden lg:grid grid-cols-5 xl:grid-cols-7  gap-2">
                    {sizeOptions.map(sizeOption => (
                      <button
                        key={sizeOption}
                        onClick={() => handleSizeClick(sizeOption)}
                        className={`border py-3 px-4 border-gray-300 transition cursor-pointer text-base whitespace-nowrap ${size === sizeOption ? 'bg-black text-white' : 'hover:bg-black hover:text-white'}`}
                      >
                        {sizeOption}
                      </button>
                    ))}
                  </div>

                  {sizeError && (
                    <div className="mt-2 text-red-600 border border-red-600 rounded p-3 flex items-center justify-between">
                      <span>Please select a size</span>
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="flex items-center gap-4 mt-10">
              <div className='border border-gray-300 px-7 py-2.5'>
                {isWishlisted ? (
                  <FaHeart
                    onClick={handleWishlist}
                    className="text-3xl cursor-pointer text-black"
                    title="Remove from Wishlist"
                  />
                ) : (
                  <FaRegHeart
                    onClick={handleWishlist}
                    className="text-3xl cursor-pointer text-gray-400"
                    title="Add to Wishlist"
                  />
                )}
              </div>
              <button
                onClick={handleAdd}
                className="bg-black text-white cursor-pointer px-6 py-4 w-full text-sm uppercase font-semibold"
              >
                Add to Cart
              </button>
            </div>

            <div
              onClick={() => {
                const el = document.getElementById('description');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="cursor-pointer underline text-l font-bold mt-6"
            >
              Read description
            </div>
          </div>
        </div>
      </div>

      <DetailsSlider />

      <div
        id="description"
        className="mt-[80px] bg-gray-100 py-4 px-6 text-gray-700 prose max-w-none scroll-mt-[150px]"
      >
        <div>
          <p className='text-2xl text-black font-bold mb-[10px]'>Description</p>
        </div>
        <div dangerouslySetInnerHTML={{ __html: product.description }} />
      </div>

      {showBasket && (
        window.innerWidth < 768
          ? <DetailsModal setFlag={setShowBasket} />
          : <BasketModal setFlag={setShowBasket} />
      )}
    </div>
  );
};

export default Details;

