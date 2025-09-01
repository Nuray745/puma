import { useEffect, useState } from 'react';
import { getCategories, getProduct } from '../service';
import { useNavigate, useParams } from 'react-router';
import FilterModal from '../components/FilterModal';
import { IoClose, IoFilterOutline } from "react-icons/io5";
import { FaAngleDown } from "react-icons/fa6";
import { MdGridView, MdOutlineCheckBoxOutlineBlank } from "react-icons/md";
import { BsGrid3X3Gap } from "react-icons/bs";

const Collection = () => {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filterModal, setFilterModal] = useState(false);
  const [selectedSize, setSelectedSize] = useState([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(10000);
  const [subcategoryName, setSubcategoryName] = useState('');
  const [sortOption, setSortOption] = useState('');
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);
  const [columns, setColumns] = useState(4);

  const navigate = useNavigate();
  const parentCategoryIds = ["1011", "1012", "1013"];

  useEffect(() => {
    const fetchCategories = async () => {
      const cats = await getCategories();
      setCategories(cats);
      for (const category of cats) {
        for (const sub of category.subcategory || []) {
          const found = sub.children?.find(child => String(child.id) === String(id));
          if (found) {
            setSubcategoryName(found.categoryName);
            return;
          }
        }
      }
      setSubcategoryName('');
    };
    fetchCategories();
  }, [id]);

  useEffect(() => {
    const fetchProducts = async () => {
      const prods = await getProduct();
      setProducts(prods);
    };
    fetchProducts();
  }, []);

  const handleClick = (productId) => {
    navigate(`/details/${productId}`);
  };

  const normalizeSize = (size) => {
    if (!size) return '';
    return String(size).trim().toLowerCase();
  };

  const filteredByCategory = products.filter(product => {
    if (id === "all") return true;
    if (parentCategoryIds.includes(id)) {
      return String(product.clidrenID) === id;
    } else {
      return String(product.sendProduct) === id;
    }
  });

  const filteredBySize = filteredByCategory.filter(product => {
    if (selectedSize.length === 0) return true;
    const productSizes = product.productMeasurements?.metric
      ?.slice(1)
      ?.filter(row => parseInt(row.at(-1)) > 0)
      ?.map(row => normalizeSize(row[0])) || [];
    const selectedSizesNormalized = selectedSize.map(normalizeSize);
    return selectedSizesNormalized.every(size => productSizes.includes(size));
  });

  const productsToShow = filteredBySize.filter(product => {
    const prices = product.variations?.map(v => v.productPrice?.price) || [];
    return prices.some(price => price >= minPrice && price <= maxPrice);
  });

  const sortedProducts = [...productsToShow].sort((a, b) => {
    const priceA = a.variations?.[0]?.productPrice?.price ?? 0;
    const priceB = b.variations?.[0]?.productPrice?.price ?? 0;

    if (sortOption === 'lowToHigh') return priceA - priceB;
    if (sortOption === 'highToLow') return priceB - priceA;
    return 0;
  });

  return (
    <div className="relative mt-[100px]">
      {filterModal && (
        <>
          <div
            className="fixed inset-0 bg-black opacity-30 z-40"
            onClick={() => setFilterModal(false)}
          />
          <div className="fixed w-70 top-0 left-0 md:w-100 h-full bg-white z-50 shadow-lg transition-transform duration-300 transform translate-x-0">

            <FilterModal
              setFlag={setFilterModal}
              selectedSize={selectedSize}
              setSelectedSize={setSelectedSize}
              minPrice={minPrice}
              maxPrice={maxPrice}
              setMinPrice={setMinPrice}
              setMaxPrice={setMaxPrice}
              sortedProductsLength={sortedProducts.length}
            />
          </div>
        </>
      )}

      <div className="max-w-[1500px] mx-auto px-4 ">
        <div className="flex justify-between items-center border-b border-b-gray-200 mb-6 py-8">
          <h1 className="text-3xl font-bold  w-full">
            {subcategoryName || 'Collection'}
          </h1>
        </div>

        <div className='flex justify-between border-b mb-7 border-b-gray-200 relative'>
          <button
            className="bg-white font-bold border-1 cursor-pointer border-gray-400 flex gap-3 hover:border-black items-center text-black px-5 py-2 mb-6"
            onClick={() => setFilterModal(true)}
          >
            FILTER
            <IoFilterOutline className='text-xl' />
          </button>

          <div className='relative'>
            <button
              className="bg-white font-bold border-1 border-gray-400 cursor-pointer flex gap-3 hover:border-black items-center text-black px-3 py-2 mb-6"
              onClick={() => setSortDropdownOpen(!sortDropdownOpen)}
            >
              SORT BY
              <FaAngleDown className="text-xl" />
            </button>

            {sortDropdownOpen && (
              <div className="absolute right-0 mt-1 w-48  bg-white border rounded shadow-md z-10">
                <button
                  onClick={() => { setSortOption('lowToHigh'); setSortDropdownOpen(false); }}
                  className="block w-fullcursor-pointer text-left px-4 py-2 hover:bg-gray-100"
                >
                  Price: Low to High
                </button>
                <button
                  onClick={() => { setSortOption('highToLow'); setSortDropdownOpen(false); }}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  Price: High to Low
                </button>
              </div>
            )}
          </div>
        </div>

        <div className='flex justify-between items-center mb-8'>
          <p className="font-extrabold text-2xl">{sortedProducts.length} PRODUCTS</p>
          <div className="hidden md:flex gap-3 text-2xl">
            <MdGridView onClick={() => setColumns(2)} className="cursor-pointer" />
            <BsGrid3X3Gap onClick={() => setColumns(4)} className="cursor-pointer" />
          </div>

          <div className='flex md:hidden gap-3 text-2xl'>
            <MdOutlineCheckBoxOutlineBlank onClick={() => setColumns(1)} className="cursor-pointer" />
            <MdGridView onClick={() => setColumns(2)} className="cursor-pointer" />
          </div>
        </div>

        {sortedProducts.length === 0 ? (
          <p className="text-center text-gray-500">No products found.</p>
        ) : (
          <div className={`grid gap-6 ${columns === 1 ? 'grid-cols-1 md:grid-cols-2' :
            columns === 2 ? 'grid-cols-2 md:grid-cols-2' :
              columns === 4 ? 'grid-cols-2 md:grid-cols-4' :
                'grid-cols-2 md:grid-cols-4'
            }`}>
            {sortedProducts.map(product => (
              <div
                onClick={() => handleClick(product.id)}
                key={product.id}
                className={`shadow overflow-hidden cursor-pointer hover:shadow-lg transition-shadow duration-300 flex flex-col 
    ${columns === 1 ? 'h-[500px]' : columns === 2 ? 'md:h-[800px]' : 'md:h-[470px]'}
  `}
              >

                <div className={`${columns === 1 ? 'h-[350px]' : columns === 2 ? 'md:h-[650px]' : 'md:h-[330px]'} h-[150px] md:w-full`}>
                  <img
                    src={product.variations?.[0]?.images?.[0]?.href || "/assets/placeholder.png"}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-4 flex flex-col h-full">
                  <div>
                    <div className="text-sm text-gray-500 mb-2">
                      {product.colors?.length || 0} COLOR
                    </div>
                    <h2 className="text-[14px] md:text-[16px] font-semibold leading-tight">
                      {product.name}
                    </h2>
                  </div>

                  <div className="mt-auto">
                    <div className="mt-3 md:flex items-center justify-between">
                      <div className='bg-blue-600 text-xs font-bold rounded-xs flex items-center justify-center text-white py-1 px-1 w-[110px]'>
                        BEST SELLER
                      </div>
                      {[...new Set(product.variations?.map(item => item.productPrice?.price))].map((price, index) => (
                        <span key={index} className="text-black text-lg rounded">
                          {price} $
                        </span>
                      ))}
                    </div>
                  </div>
                </div>


              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Collection;
