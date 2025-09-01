import React from 'react';
import { useNavigate } from 'react-router';

const ProductSlider = ({ products = [] }) => {
    const navigate = useNavigate();

    const product = [
        {
            id: "400331",
            name: "Voltaic Evo Women's Shoes",
            type: "shoe",
            images: [
                {
                    href: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_750,h_750/global/309720/05/sv01/fnd/PNA/fmt/png/Voltaic-Evo-Women's-Training-Shoe",
                    alt: "Cool Running Shoes"
                }
            ]
        },
        {
            id: "399781",
            name: "Softride Hybrid Skins Women's Shoes",
            type: "shoe",
            images: [
                {
                    href: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_750,h_750/global/311102/01/sv01/fnd/PNA/fmt/png/Softride-Harli-Hybrid-Skins-Women's-Running-Shoes",
                    alt: "Casual Sneakers"
                }
            ]
        },
        {
            id: "311348",
            name: "PUMA Black-Brandy",
            type: "clothing",
            images: [
                {
                    href: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_750,h_750/global/401035/05/sv01/fnd/PNA/fmt/png/Suede-Moccasin-Sneakers-Unisex",
                    alt: "Plain T-Shirt"
                }
            ]
        },
        {
            id: "401744",
            name: "Palermo Leather Women's Sneakers",
            type: "clothing",
            images: [
                {
                    href: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_750,h_750/global/397647/03/sv01/fnd/PNA/fmt/png/Palermo-Leather-Women's-Sneakers",
                    alt: "Plain T-Shirt"
                }
            ]
        },
        {
            id: "398374",
            name: "GV Special Sneakers",
            type: "clothing",
            images: [
                {
                    href: "/assets/shoe5.avif",
                    alt: "Plain T-Shirt"
                }
            ]
        },
        {
            id: "401360",
            name: "PUMA Indoor Sneakers",
            type: "clothing",
            images: [
                {
                    href: "/assets/shoe6.avif",
                    alt: "Plain T-Shirt"
                }
            ]
        }
    ];

    const handleClick = (id) => {
        navigate(`/details/${id}`);
    }

    return (
        <div className='my-[50px]'>
            <div className='text-center text-[28px] md:text-[30px] font-extrabold'>
                <h2>THE BEST SELLER SHOES</h2>
            </div>
            <div className="overflow-x-auto scroll-smooth px-4 py-6 custom-scrollbar">

                <div className="flex gap-8 w-max">
                    {product.map((item, idx) => (
                        <div
                            key={idx}
                            onClick={() => handleClick(item.id)}
                            className="snap-start flex-shrink-0 text-center cursor-pointer"
                            style={{ minWidth: '250px' }}
                        >
                            <img
                                src={item.images?.[0]?.href || "/assets/placeholder.png"}
                                alt={item.name}
                                className="w-full h-[300px] object-contain mb-4 mx-auto"
                            />
                            <p className="text-lg font-semibold">{item.name}</p>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
};

export default ProductSlider;
