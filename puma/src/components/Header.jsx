  import { IoSearch, IoClose } from "react-icons/io5";
  import { FaRegHeart, FaHeart } from "react-icons/fa";
  import { GrCart } from "react-icons/gr";
  import { MdOutlinePerson } from "react-icons/md";
  import { HiMenu } from "react-icons/hi";
  import { FaChevronUp } from "react-icons/fa6";
  import { Link, useNavigate } from "react-router";
  import { useEffect, useState } from "react";
  import { getCategories, getProduct } from "../service";
  import SearchModal from "./SearchModal";
  import BasketModal from "./BasketModal";
  import { useSelector } from "react-redux";

  const Header = () => {
    const [search, setSearch] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [flag, setFlag] = useState(false);
    const [categoriesData, setCategoriesData] = useState([]);
    const [allProducts, setAllProducts] = useState([]);
    const [value, setValue] = useState('');
    const [searchproduct, setSearchproduct] = useState([]);
    const [rotateCloseIcon, setRotateCloseIcon] = useState(false);
    const [openCategories, setOpenCategories] = useState([]);
    const [openSubCategories, setOpenSubCategories] = useState({});

    const basket = useSelector((store) => store.basket?.items || []);
    const wishlist = useSelector((store) => store.wishlist?.items || []);
    const navigate = useNavigate()

    useEffect(() => {
      async function getData() {
        const categories = await getCategories();
        const products = await getProduct();
        setCategoriesData(categories || []);
        setAllProducts(products || []);
      }
      getData();
    }, []);

    useEffect(() => {
      if (value.trim() === '') {
        setSearchproduct([]);
      } else {
        const filtered = allProducts.filter(product =>
          product.name.toLowerCase().includes(value.toLowerCase())
        );
        setSearchproduct(filtered);
      }
    }, [value, allProducts]);

    const toggleCategory = (index) => {
      if (openCategories.includes(index)) {
        setOpenCategories(openCategories.filter((i) => i !== index));
      } else {
        setOpenCategories([...openCategories, index]);
      }
    };

    const toggleSubCategory = (cat, sub) => {
      const key = `${cat}-${sub}`;
      setOpenSubCategories(prev => ({
        ...prev,
        [key]: !prev[key]
      }));
    };
    const totalCount = basket.reduce((sum, item) => sum + (item.count || 1), 0); 




    return (
      <div className="fixed top-0 left-0 w-full bg-black p-4 z-50">
        <div className="max-w-[1450px] mx-auto flex items-center justify-between relative">
          <div className="flex gap-7 items-center">
            <HiMenu className="text-white text-2xl block lg:hidden cursor-pointer" onClick={() => setMenuOpen(!menuOpen)} />
            <button onClick={() => setSearch(true)} className="text-white p-1 block lg:hidden">
              <IoSearch className="text-2xl" />
            </button>

            <Link to={"/"}>
              <img src="/assets/logo.png" alt="Logo" className="w-[40px] hidden lg:block" />
            </Link>
            <Link to={'/'} className="absolute left-1/2 transform -translate-x-1/2 lg:static lg:transform-none">
              <img src="/assets/logo.png" alt="Logo" className="w-[40px] block lg:hidden" />
            </Link>

            <div className="hidden lg:flex gap-7 text-white items-center">
              {categoriesData.map((item, idx) => (
                <div className="group relative cursor-pointer" key={idx}>
                  <p>{item.categoryName}</p>
                  <div className="fixed left-0 top-[70px] w-screen bg-white text-black py-10 px-12 opacity-0 invisible scale-95 group-hover:opacity-100 group-hover:visible group-hover:scale-100 transition-all duration-300 ease-in-out shadow-2xl rounded-md z-40 flex justify-center">
                    <div className="max-w-[1400px] w-full flex gap-12">
                      <div className="min-w-[200px]">
                        <h3 className="text-lg font-semibold mb-4">{item.categoryName} Mega Menu</h3>
                        <div className="flex flex-col gap-2">
                          {item.quickLinks?.map((elm, i) => (
                            <p key={i} className="text-sm text-gray-700">{elm}</p>
                          ))}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-10">
                        {item.subcategory?.map((sub, idx) => (
                          <div key={`subcat-${idx}`} className="min-w-[180px]">
                            <p className="font-semibold mb-2">{sub.categoryName}</p>
                            <div className="flex flex-col gap-1 text-sm text-gray-600">
                              {sub.children?.map(child => (
                                <Link onClick={() => setFlag(false)} key={child.id} to={`/collection/${child.id}`}>
                                  {child.categoryName}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-7">
            <button onClick={() => setSearch(true)} className="border border-white cursor-pointer text-white px-[25px] py-[10px] hidden lg:flex items-center gap-2">
              <IoSearch className="text-xl" />
              <span className="text-sm">Search</span>
            </button>

            <Link to="/wishlist" className="relative hidden md:block">
              <FaRegHeart className="text-white text-xl cursor-pointer" />
              {wishlist.length > 0 && (
                <span className="bg-red-800 rounded-full text-white size-5 flex justify-center items-center absolute -top-4 -right-3 text-xs">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <div className="relative">
              <Link to={"/basket"}>
                <GrCart className="text-xl cursor-pointer text-white" />
              </Link>
              {basket.length > 0 && (
                <span className="bg-red-800 text-sm rounded-full text-white size-5 flex justify-center items-center absolute -top-4 -right-3">
                  {totalCount}
                </span>
              )}
            </div>
            {flag && <BasketModal setFlag={setFlag} basket={basket} />}

            <button
              onClick={() => {
                const currentUser = JSON.parse(localStorage.getItem("currentUser"));
                if (currentUser) {
                  navigate("/account");
                } else {
                  navigate("/login");
                }
              }}
            >
              <MdOutlinePerson className="text-white text-2xl cursor-pointer" />
            </button>
          </div>
        </div>

        {search && (
          <div className="fixed top-0 left-0 w-full h-[500px] bg-white z-40 transition-all duration-500 ease-in-out">
            <div className="max-w-[1400px] mx-auto p-6 relative">
              <button onClick={() => setSearch(false)} className="absolute cursor-pointer top-4 right-6 text-black text-xl">
                ✕
              </button>
              <input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                type="text"
                placeholder="Search for products..."
                className="w-full border border-gray-300 p-4 mt-[25px] rounded-md text-black text-lg"
                autoFocus
              />
              <div className="mt-6 max-h-[350px] overflow-y-auto rounded-md border border-gray-200">
                {value && searchproduct.length > 0 ? (
                  searchproduct.map(item => (
                    <SearchModal setValue={setValue} setSearch={setSearch} key={item.id} item={item} />
                  ))
                ) : (
                  value && (
                    <p className="text-gray-500 px-4 py-2">No products found for "{value}"</p>
                  )
                )}
              </div>
            </div>
          </div>
        )}

        <div className={`fixed top-0 left-0 w-full h-screen bg-white z-40 transition-transform duration-500 ease-in-out transform ${menuOpen ? 'translate-y-0' : '-translate-y-full'} lg:hidden`}>
          <div className="p-6 overflow-y-auto h-full">
            <button
              onClick={() => {
                setRotateCloseIcon(true);
                setTimeout(() => {
                  setMenuOpen(false);
                  setRotateCloseIcon(false);
                }, 300);
              }}
              className="text-black mb-6"
            >
              <IoClose className={`text-3xl inline-block transition-transform duration-300 transform ${rotateCloseIcon ? 'rotate-180' : 'rotate-0'}`} />
            </button>

            <ul className="flex flex-col gap-5 text-black font-extrabold text-lg">
              {categoriesData.map((item, catIdx) => (
                <li key={catIdx} className="border-b border-gray-300 last:border-b-0 pb-2">
                  <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleCategory(catIdx)}>
                    <span>{item.categoryName}</span>
                    <span className={`transform transition-transform duration-300 ${openCategories.includes(catIdx) ? 'rotate-180' : ''}`}>
                      <FaChevronUp />
                    </span>
                  </div>

                  <div className={`ml-4 mt-2 pt-3 flex flex-col gap-3 text-sm text-gray-700 overflow-hidden transition-all duration-500 ease-in-out 
                    ${openCategories.includes(catIdx) ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                    {item.subcategory?.map((sub, subIdx) => (
                      <div key={subIdx}>
                        <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleSubCategory(catIdx, subIdx)}>
                          <p className="font-semibold">{sub.categoryName}</p>
                          <span className={`transform transition-transform duration-300 ${openSubCategories[`${catIdx}-${subIdx}`] ? 'rotate-180' : ''}`}>
                            <FaChevronUp />
                          </span>
                        </div>

                        <div className={`ml-4 mt-1 flex flex-col gap-1 text-sm text-gray-600 overflow-hidden transition-all duration-500 ease-in-out 
                          ${openSubCategories[`${catIdx}-${subIdx}`] ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                          {sub.children?.map((child) => (
                            <Link key={child.id} to={`/collection/${child.id}`} onClick={() => {
                              setFlag(false);
                              setMenuOpen(false);
                            }}>
                              {child.categoryName}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </li>
              ))}
            </ul>

            <Link to={"/wishlist"} onClick={() => {
              setFlag(false);
              setMenuOpen(false);
            }}>
              <button className="bg-black text-white flex justify-center items-center gap-2 w-full py-2 mt-6">
                <FaHeart />
                Wishlist
              </button>
            </Link>
          </div>
        </div>
      </div>
    );
  };

  export default Header;

