import { Link, useNavigate } from "react-router";
import { FaUser, FaBox, FaHeart, FaRegAddressCard, FaSlidersH } from "react-icons/fa";

const Account = () => {
    const navigate = useNavigate();
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
        navigate("/login");
        return null;
    }

    const handleLogout = () => {
        localStorage.removeItem("currentUser");
        navigate("/login");
    };

    return (
        <div className="mt-30 flex flex-col lg:flex-row min-h-[70vh]">
            
            <div className="block lg:hidden px-4 py-4">
                <h1 className="text-[32px] font-bold">Hello, {currentUser.name}</h1>
            </div>

            <aside className="w-full lg:w-80 bg-gray-50 border-r-gray-300 border-r">
                <nav className="flex flex-col">
                    <button className="flex items-center gap-3 px-4 py-3 hover:bg-gray-200 font-semibold border-l-4 border-black">
                        <FaUser size={28} /> Account Overview
                    </button>
                    <button className="flex items-center gap-3 px-4 py-3 hover:bg-gray-200 font-semibold">
                        <FaBox size={28} /> My Orders
                    </button>
                    <Link
                        to="/wishlist"
                        className="flex items-center gap-3 px-4 py-3 hover:bg-gray-200 font-semibold"
                    >
                        <FaHeart size={28} /> Wishlist
                    </Link>
                    <button className="flex items-center gap-3 px-4 py-3 hover:bg-gray-200 font-semibold">
                        <FaRegAddressCard size={28} /> Addresses
                    </button>
                    <button className="flex items-center gap-3 px-4 py-3 hover:bg-gray-200 font-semibold">
                        <FaSlidersH size={28} /> Account Settings
                    </button>
                </nav>

                <div className="mt-8 px-4 text-sm">
                    <p className="font-bold mb-2">Need Help?</p>
                    <ul className="space-y-1 text-gray-600">
                        <li className="hover:underline cursor-pointer">Shipping and Delivery</li>
                        <li className="hover:underline cursor-pointer">Return Policy</li>
                        <li className="hover:underline cursor-pointer">Contact Us</li>
                        <li className="hover:underline cursor-pointer">Privacy Policy</li>
                    </ul>
                </div>

                <button
                    onClick={handleLogout}
                    className="mt-6 px-4 text-black cursor-pointer font-bold underline"
                >
                    LOGOUT
                </button>
            </aside>

            <main className="hidden lg:block flex-1 px-8">
                <h1 className="text-[40px] font-bold mt-4">Hello, {currentUser.name}</h1>
            </main>
        </div>
    );
};

export default Account;
