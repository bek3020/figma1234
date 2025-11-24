import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import Logo from "../assets/img/logo.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navLinkClass = ({ isActive }) =>
    `relative text-[14px] font-normal leading-[24px] pb-[2px] 
    before:absolute before:w-0 before:h-[1px] before:bg-green-600 before:bottom-0 before:left-0
    hover:text-green-600 hover:before:w-full transition-all
    ${isActive ? "text-green-600 before:w-full" : "text-gray-700"}
    `;

  return (
    <>
      <header className="shadow-md bg-white py-3 mb-8 sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <img src={Logo} alt="logo" className="h-6" />
            </div>

            <nav className="hidden lg:flex items-center">
              <NavLink
                to="/"
                className={(props) => navLinkClass(props) + " pr-4 mr-4"}
              >
                HOME
              </NavLink>
              <NavLink
                to="/praducts"
                className={(props) => navLinkClass(props) + " pr-4 mr-4"}
              >
                ALL PRODUCTS
              </NavLink>
              <NavLink
                to="/about"
                className={(props) => navLinkClass(props) + " pr-4 mr-4"}
              >
                ABOUT SEEDRA
              </NavLink>
              <NavLink
                to="/blog"
                className={(props) => navLinkClass(props) + " pr-4 mr-4"}
              >
                OUR BLOG
              </NavLink>
              <NavLink to="/contact" className={navLinkClass}>
                CONTACTS
              </NavLink>
            </nav>

            <div className="hidden lg:flex items-center gap-2">
              <a
                href="#!"
                className="transition group text-gray-500 hover:text-green-600"
              >
                <i className="fab fa-facebook-f text-xl"></i>
              </a>
              <a
                href="#!"
                className="transition group text-gray-500 hover:text-green-600"
              >
                <i className="fab fa-twitter text-xl"></i>
              </a>
            </div>

            <form
              className="hidden lg:flex items-center gap-4 border border-gray-300 px-5 py-3 rounded-full
              focus-within:border-green-600 transition"
            >
              <button type="submit" aria-label="Search">
                {/* SVG path to'ldirildi (oddiy qidiruv ikonasi) */}
                <svg width="24" height="24" viewBox="0 0 24 24">
                  <path
                    fill="#70737C"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm11-3.5a.5.5 0 01-.35.15l-4-4a.5.5 0 010-.7l4-4a.5.5 0 01.7.7L18.7 10l2.3 2.3a.5.5 0 010 .7z"
                  />
                </svg>
              </button>
              <input
                type="text"
                placeholder="Search"
                className="text-[14px] text-gray-500 outline-none border-none w-[120px]"
              />
            </form>

            <div className="hidden lg:flex items-center gap-6">
              <button aria-label="Wishlist">
                <i className="fa-solid fa-heart text-xl text-gray-500 hover:text-green-600 transition"></i>
              </button>
              <button aria-label="Cart">
                <i className="fa-solid fa-cart-shopping text-xl text-gray-500 hover:text-green-600 transition"></i>
              </button>
            </div>
            <div className="lg:hidden block">
              <button
                onClick={toggleMenu}
                aria-label="Toggle Menu"
                className="text-base font-semibold px-3 py-2 border border-gray-300 rounded-lg text-gray-700 hover:text-green-600 hover:border-green-600 transition"
              >
                {isMenuOpen ? (
                  <span className=" font-bold">X</span> // Yopish matni
                ) : (
                  <i className="fa-solid fa-list"></i>
                )}
              </button>
            </div>
          </div>
        </div>

        <nav
          className={`lg:hidden transition-all duration-300 ${
            isMenuOpen
              ? "max-h-96 opacity-100 py-4 border-t border-gray-100"
              : "max-h-0 opacity-0 overflow-hidden"
          }`}
        >
          <div className="flex flex-col container mx-auto px-4 space-y-2">
            <NavLink
              onClick={toggleMenu}
              to="/"
              className={(props) =>
                navLinkClass(props) + " py-2 hover:bg-gray-50 block px-3"
              }
            >
              HOME
            </NavLink>
            <NavLink
              onClick={toggleMenu}
              to="/praducts"
              className={(props) =>
                navLinkClass(props) + " py-2 hover:bg-gray-50 block px-3"
              }
            >
              ALL PRODUCTS
            </NavLink>
            <NavLink
              onClick={toggleMenu}
              to="/about"
              className={(props) =>
                navLinkClass(props) + " py-2 hover:bg-gray-50 block px-3"
              }
            >
              ABOUT SEEDRA
            </NavLink>
            <NavLink
              onClick={toggleMenu}
              to="/blog"
              className={(props) =>
                navLinkClass(props) + " py-2 hover:bg-gray-50 block px-3"
              }
            >
              OUR BLOG
            </NavLink>
            <NavLink
              onClick={toggleMenu}
              to="/contact"
              className={(props) =>
                navLinkClass(props) + " py-2 hover:bg-gray-50 block px-3"
              }
            >
              CONTACTS
            </NavLink>
            <div className="flex items-center gap-6 pt-4 border-t border-gray-100 mt-2">
              <button
                aria-label="Wishlist"
                className="text-xl text-gray-500 hover:text-green-600 transition"
              >
                <i className="fa-solid fa-heart"></i>
              </button>
              <button
                aria-label="Cart"
                className="text-xl text-gray-500 hover:text-green-600 transition"
              >
                <i className="fa-solid fa-cart-shopping"></i>
              </button>
              <form className="flex items-center gap-2 border border-gray-300 px-3 py-1 rounded-full w-full">
                <input
                  type="text"
                  placeholder="Search"
                  className="text-[14px] text-gray-500 outline-none border-none w-full"
                />
                <button
                  type="submit"
                  aria-label="Search Submit"
                  className="p-1"
                >
                  <i className="fa-solid fa-magnifying-glass text-gray-500 text-sm"></i>
                </button>
              </form>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Header;
