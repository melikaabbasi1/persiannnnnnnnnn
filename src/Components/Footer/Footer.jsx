import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-white w-full shadow-sm">
      <div className="w-full max-w-screen-xl mx-auto p-4 md:py-8">
        <div className="sm:flex sm:items-center sm:justify-between">
          <Link
            to="/"
            className="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse"
          >
            <img src="./logo.svg" className="h-8" alt="Persian TTS Logo" />
            <span className="self-center text-2xl font-semibold whitespace-nowrap ">
              Persian TTS
            </span>
          </Link>
          <ul className="flex flex-wrap items-center mb-6 text-sm font-medium text-gray-500 sm:mb-0 ">
            <li>
              <Link to="/pricing" className="hover:underline me-4 md:me-6">
                Pricing
              </Link>
            </li>
            <li>
              <Link to="/login" className="hover:underline me-4 md:me-6">
                Login
              </Link>
            </li>
            <li>
              <a
                href="https://aws.amazon.com/polly/what-is-text-to-speech/"
                className="hover:underline me-4 md:me-6"
                target="_blank"
              >
                Learn More
              </a>
            </li>
          </ul>
        </div>
        <hr className="my-6 border-gray-200 sm:mx-auto  lg:my-8" />
        <span className="block text-sm text-gray-500 sm:text-center ">
          © 2025{" "}
          <Link to="/" className="hover:underline">
            Persian TTS™
          </Link>
          . All Rights Reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
