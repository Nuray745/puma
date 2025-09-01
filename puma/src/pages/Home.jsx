import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import ProductSlider from '../components/ProductSlider';

const Home = () => {
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkIsMobile = () => setIsMobile(window.innerWidth <= 767);
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  const handleShopClick = (clidrenID) => {
    navigate(`/collection/${clidrenID}`);
  };

  const categories = [
    {
      title: "PUMA X JURASSIC WORLD",
      img: "/assets/picture1.avif",
      id: 5011,
    },
    {
      title: "ANIMAL PRINT",
      img: "/assets/picture2.avif",
      id: 5012
    },
    {
      title: "JERSEYS",
      img: "/assets/picture3.avif",
      id: 5013,
    },
    {
      title: "WHITE SHOES",
      img: "/assets/picture4.avif",
      id: "5014",
    },
  ];


  const mobileVideo = "https://images.puma.com/video/upload/f_auto:video,fl_keep_dar,w_854/cms/videos/880f309d9e0d350a6ce0d08ebc58d67fccd5a71f?_a=BAMAK+eA0";
  const desktopVideo = "https://images.puma.com/video/upload/f_auto:video,fl_keep_dar,w_854/cms/videos/f012662712b26514c1bdf9b2f9ada0c502525555?_a=BAMAK+eA0"

  return (
    <div>
      <video
        className="w-full h-[570px] object-cover mt-[64px] lg:mt-[70px]"
        autoPlay
        loop
        muted
        playsInline
        controlsList="nodownload"
        preload="auto"
        key={isMobile ? 'mobile' : 'desktop'}
      >
        <source
          src={isMobile ? mobileVideo : desktopVideo}
          type="video/mp4"
        />
      </video>

      <div className="text-center mt-[40px] mb-[50px]">
        <p className="text-[28px] font-extrabold">WALK THE WALK</p>
        <p className="text-[18px]">BACK TO SCHOOL WITH PUMA</p>

        <div className="flex flex-wrap justify-center items-center gap-4 mt-4">
          <button onClick={() => handleShopClick(1012)} className="bg-black text-white hover:bg-gray-900 cursor-pointer  font-semibold px-[20px] py-[8px] rounded">Shop Men</button>
          <button onClick={() => handleShopClick(1011)} className="bg-black text-white hover:bg-gray-900 cursor-pointer font-semibold px-[20px] py-[8px] rounded">Shop Women</button>

          <div className="w-full flex justify-center sm:w-auto">
            <button onClick={() => handleShopClick(1013)} className="bg-black text-white hover:bg-gray-900 cursor-pointer font-semibold px-[20px] py-[8px] rounded">Shop Kids</button>
          </div>
        </div>
      </div>

      <div className="relative w-full mx-auto mb-[30px]">
        <img src="/assets/rosemob.avif" alt="Mobile" className="block md:hidden w-full h-auto" />

        <img src="/assets/rose.avif" alt="Desktop" className="hidden md:block w-full h-auto" />


        <div className="absolute top-1/2 left-20 transform -translate-y-1/2 text-white space-y-2 hidden md:block">
          <h2 className="text-3xl font-extrabold">SPEEDCAT</h2>
          <p className="text-lg">FULL THROTTLE FASHION</p>
          <span className="block text-sm">WORN BY ROSÉ</span>
          <button
            onClick={() => handleShopClick("all")}
            className="mt-4 px-5 py-2 cursor-pointer hover:bg-gray-300 bg-white text-black uppercase text-sm"
          >
            Shop now
          </button>
        </div>

        <div className="md:hidden px-4 py-6 text-center space-y-2 bg-white">
          <h2 className="text-2xl font-bold">SPEEDCAT</h2>
          <p className="text-base">FULL THROTTLE FASHION</p>
          <span className="block text-sm">WORN BY ROSÉ</span>
          <button
            onClick={() => handleShopClick("all")}
            className="mt-4 px-5 py-2 text-white  bg-black md:bg-white md:text-black uppercase text-sm"
          >
            Shop now
          </button>
        </div>
      </div>
      <ProductSlider />


      <div className="flex flex-col text-center w-full max-w-[1500px] mx-auto px-4 sm:flex-row justify-around items-center gap-4">
        <div className="text-center">
          <img className="w-full" src="/assets/home1.avif" alt="" />
          <div className='mt-[15px]'>
            <p className='text-[20px] font-semibold'>CLOSET REFRESH</p>
            <p className='text-sm text-gray-600'>Discover what's new now</p>
          </div>
          <div className='flex flex-col gap-3 mt-4 items-center'>
            <button onClick={() => handleShopClick(1012)} className="bg-black text-white hover:bg-gray-900 cursor-pointer font-bold text-sm py-2 w-[250px]">MEN'S NEW ARRIVALS</button>
            <button onClick={() => handleShopClick(1011)} className="bg-black text-white hover:bg-gray-900 cursor-pointer font-bold text-sm py-2 w-[250px]">WOMEN'S NEW ARRIVALS</button>
          </div>
        </div>

        <div className="text-center">
          <img className="w-full" src="/assets/home2.avif" alt="" />
          <div className='mt-[15px]'>
            <p className='text-[20px] font-semibold'>BEST SELLING STYLES</p>
            <p className='text-sm text-gray-600'>Explore popular picks</p>
          </div>
          <div className='flex flex-col gap-3 mt-4 items-center'>
            <button onClick={() => handleShopClick(1012)} className="bg-black text-white hover:bg-gray-900 cursor-pointer font-bold text-sm py-2 w-[250px]">MEN'S BEST SELLERS</button>
            <button onClick={() => handleShopClick(1011)} className="bg-black text-white hover:bg-gray-900 cursor-pointer font-bold text-sm py-2 w-[250px]">WOMEN'S BEST SELLERS</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 mt-[40px] md:grid-cols-4 gap-4 p-4">
        {categories.map((item, index) => (
          <Link
            key={index}
            to={`/collection/${item.id}`}
            className="relative h-40 md:h-80 bg-black text-white overflow-hidden rounded-lg"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute bottom-2 left-2 font-bold text-lg">
              {item.title}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;
