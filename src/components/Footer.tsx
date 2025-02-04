import Link from "next/link";
import React from "react";
import { FaBlog, FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-between bg-black py-5 text-center px-5 md:px-12 lg:px-28">
      <h1 className="flex items-center gap-1 sm:gap-2 text-[22px] sm:text-3xl font-semibold text-white">
        <FaBlog className="w-6 h-6 sm:w-9 sm:h-9" />
        <Link href="/">G-Blogs</Link>
      </h1>
      <p className="text-white mt-4 sm:mt-0">
        © 2025 <Link href="/">G-Blogs</Link>. All rights reserved.
      </p>
      <div className="flex mt-2 sm:mt-0">
        <Link href="https://github.com/ghufran29">
          <FaGithub className="text-white w-6 h-6 mx-2 hover:text-gray-400" />
        </Link>
        <Link href="https://linkedin.com/in/ghufran29">
          <FaLinkedin className="text-white w-6 h-6 mx-2 hover:text-gray-400" />
        </Link>
          <FaTwitter className="text-white w-6 h-6 mx-2 hover:text-gray-400" />
      </div>
    </div>
  );
};

export default Footer;
