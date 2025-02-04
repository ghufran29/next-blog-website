import React from 'react'

const Hero = () => {
  return (
    <div className="py-5 px-5 md:px-12 lg:px-28">
        <div className="text-center my-8">
        <h1 className="text-3xl sm:text-5xl font-medium">Latest Blogs</h1>
        <p className="mt-8 max-w-[740px] m-auto text-sm sm:text-lg">
        Explore the latest blogs on Technology, AI, Startups, and Lifestyle. Get easy-to-understand tips, ideas, and insights to help you stay updated and make smart choices. Read on to discover more!
        </p>
        <form
          className="flex justify-between max-w-[500px] scale-75 sm:scale-100 mx-auto mt-10 border border-black shadow-[-7px_7px_0px_#000]"
          action=""
        >
          <input
            type="email"
            placeholder="Enter your email"
            className="pl-4 outline-none"
          />
          <button
            type="submit"
            className="border-l border-black py-4 px-1 sm:px-8 active:bg-gray-600 active:text-white"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  )
}

export default Hero