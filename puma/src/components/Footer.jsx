import React, { useState } from "react";
import { FaYoutube, FaInstagram, FaFacebookF, FaPinterestP } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoChevronDown, IoChevronUp } from "react-icons/io5";

const footerData = {
  SUPPORT: [
    "Contact Us",
    "FAQ",
    "Shipping and Delivery",
    "Return Policy",
    "Terms & Conditions",
    "Privacy Policy",
    "Promotion Exclusions",
    "Do Not Sell or Share My Information",
    "Transparency in Supply Chain",
    "Cookie Settings",
  ],
  ABOUT: [
    "Company",
    "Corporate News",
    "Press Center",
    "#REFORM",
    "Investors",
    "Sustainability",
    "Careers",
  ],
  EXPLORE: ["APP", "TRAC"],
};

const socialLinks = [
  { icon: <FaYoutube />, url: "https://www.youtube.com/user/puma" },
  { icon: <FaXTwitter />, url: "https://twitter.com/PUMA" },
  { icon: <FaPinterestP />, url: "https://www.pinterest.com/puma/" },
  { icon: <FaInstagram />, url: "https://www.instagram.com/puma/" },
  { icon: <FaFacebookF />, url: "https://www.facebook.com/PUMA" },
];

const Footer = () => {
  const [open, setOpen] = useState(null);

  const toggle = (section) => {
    setOpen(open === section ? null : section);
  };

  return (
    <footer className="bg-black text-white pt-8 mt-[50px]">
      <div className="hidden md:flex justify-between max-w-6xl mx-auto px-6">
        <div>
          <h3 className="font-bold text-[18px] mb-3">SUPPORT</h3>
          <ul className="space-y-2 text-sm">
            {footerData.SUPPORT.map((item, i) => (
              <li key={i} className="hover:underline cursor-pointer">{item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-[18px] mb-3">ABOUT</h3>
          <ul className="space-y-2 text-sm">
            {footerData.ABOUT.map((item, i) => (
              <li key={i} className="hover:underline cursor-pointer">
                {item === "Company" ? (
                  <a
                    href="http://localhost:5174"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item}
                  </a>
                ) : (
                  item
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-[18px] mb-3">STAY UP TO DATE</h3>
          <p className="text-sm hover:underline cursor-pointer">Sign Up for Email</p>

          <h3 className="font-bold text-[18px] mt-6 mb-3">EXPLORE</h3>
          <div className="flex gap-3">
            {footerData.EXPLORE.map((label, i) => (
              <button
                key={i}
                className="border border-gray-500 px-4 py-3 flex flex-col items-center text-xs font-semibold"
              >
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPxP-0dt8W2kfvb6zeUIgGQrQNs0yF7Tj78A&s"
                  alt="Puma"
                  className="w-6 h-5 mb-1 "
                />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="md:hidden px-6 space-y-4">
        {Object.keys(footerData).map((section, idx) => (
          <div key={idx} className="border-b border-gray-700 pb-2">
            <button
              onClick={() => toggle(section)}
              className="w-full flex justify-between items-center py-2 font-bold"
            >
              {section}
              <span>
                {open === section ? (
                  <IoChevronUp className="text-xl" />
                ) : (
                  <IoChevronDown className="text-xl" />
                )}
              </span>
            </button>
            {open === section && (
              <ul className="space-y-2 mt-2 text-sm">
                {footerData[section].map((item, i) => (
                  <li key={i} className="hover:underline cursor-pointer">
                    {section === "ABOUT" && item === "Company" ? (
                      <a
                        href="http://localhost:5174/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item}
                      </a>
                    ) : (
                      item
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
        <div>
          <h3 className="font-bold text-[18px] mb-2">STAY UP TO DATE</h3>
          <p className="text-sm hover:underline cursor-pointer">Sign Up for Email</p>
        </div>
      </div>

      <div className="flex justify-center gap-5 text-xl mt-8">
        {socialLinks.map((s, i) => (
          <a
            key={i}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-400 transition"
          >
            {s.icon}
          </a>
        ))}
      </div>

      <div className="flex justify-center mt-6 mb-3">
        <button className="border border-gray-500 px-4 py-2 flex items-center gap-2 text-sm font-semibold">
          <img
            src="https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg"
            alt="US"
            className="w-5 h-3"
          />
          UNITED STATES
        </button>
      </div>

      <p className="text-center text-xs text-gray-400 pb-6">
        © PUMA NORTH AMERICA, INC. IMPRINT AND LEGAL DATA
      </p>
    </footer>
  );
};

export default Footer;
