import Link from "next/link";
import React from "react";
import { FaArrowRight, FaBlog } from "react-icons/fa";

const Header = () => {
  return (
    <div className="py-5 px-5 md:px-12 lg:px-28">
      <div className="flex justify-between items-center">
        <h1 className="flex items-center gap-1 sm:gap-2 text-[22px] sm:text-3xl font-bold w-[160px] sm:w-auto">
          <FaBlog className="w-6 h-6 sm:w-9 sm:h-9" /> <Link href="/">G-Blogs</Link>
        </h1>
        <button className="flex items-center gap-2 font-medium py-1 px-3 sm:py-3 sm:px-6 border border-solid border-black shadow-[-7px_7px_0px_#000] hover:scale-x-105 hover:scale-y-105 hover:shadow-none transition-all">
          Get Started <FaArrowRight />{" "}
        </button>
      </div>
      
    </div>
  );
};

export default Header;
