import React from "react";
import Footer1 from "../assets/img/logo.png";
const Footer = () => {
  return (
    <div>
      <footer className="bg-white pt-8 pb-4 px-8 sm:px-12 md:px-16">
        <div
          className="flex flex-col md:flex-row justify-between items-center text-sm border-b pb-4 mb-4"
          style={{ borderColor: "#d7e2d9" }}
        >
          <nav className="flex flex-wrap justify-center md:justify-start space-x-4 sm:space-x-8 mb-4 md:mb-0">
            <a
              href="#"
              className="font-medium hover:text-gray-900 transition duration-300"
              style={{ color: "#688c6b" }}
            >
              ALL PRODUCTS
            </a>
            <div className="text-gray-300 hidden sm:block">|</div>
            <a
              href="#"
              className="font-medium hover:text-gray-900 transition duration-300"
              style={{ color: "#688c6b" }}
            >
              ABOUT SEEDRA
            </a>
            <div className="text-gray-300 hidden sm:block">|</div>
            <a
              href="#"
              className="font-medium hover:text-gray-900 transition duration-300"
              style={{ color: "#688c6b" }}
            >
              OUR BLOG
            </a>
          </nav>

          <div
            className="text-3xl font-extrabold tracking-wider mx-0 md:mx-auto mb-4 md:mb-0"
            style={{ color: "#688c6b" }}
          >
            <img src={Footer1} alt="" />
          </div>
          <nav className="flex flex-wrap justify-center md:justify-end space-x-4 sm:space-x-8">
            <a
              href="#"
              className="text-gray-500 hover:text-gray-900 transition duration-300"
            >
              Terms&Conditions
            </a>
            <div className="text-gray-300 hidden sm:block">|</div>
            <a
              href="#"
              className="text-gray-500 hover:text-gray-900 transition duration-300"
            >
              Privacy Policy
            </a>
          </nav>
        </div>

        <div className="flex justify-between items-center text-gray-500 text-sm">
          <div className="flex space-x-4">
            <a href="#" aria-label="Instagram">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#688c6b"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 0 1 12.63 8 4 4 0 0 1 8 11.37v1.26A4 4 0 0 1 11.37 16 4 4 0 0 1 16 12.63z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="#" aria-label="Facebook">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#688c6b"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
          </div>

          <div className="text-gray-500">All rights reserved</div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
