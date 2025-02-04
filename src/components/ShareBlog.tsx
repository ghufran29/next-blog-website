"use client";
import Link from 'next/link'
import React from 'react'
import { FaFacebookF, FaWhatsapp } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

const ShareBlog = ({ blogTitle }: { blogTitle: string }) => {
  if (typeof window === "undefined") return null; 

  const currentUrl = encodeURIComponent(window.location.href);
  const text = encodeURIComponent(`Check out this blog: ${blogTitle}`);

  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${text}&url=${currentUrl}`;
  const whatsappUrl = `https://api.whatsapp.com/send?text=${text} - ${currentUrl}`;

  return (
    <div className='mt-20 mb-10'>
      <p className='text-black font-semibold my-4'>Share this article on social media</p>
      <div className="flex">
        <Link href={facebookUrl} target="_blank">
          <FaFacebookF className='w-8 h-8 mx-2 bg-gray-50 hover:bg-gray-200 p-1 rounded-full shadow-lg'/>
        </Link>
        <Link href={twitterUrl} target="_blank">
          <FaXTwitter className='w-8 h-8 mx-2 bg-gray-50 hover:bg-gray-200 p-1 rounded-full shadow-lg'/>
        </Link>
        <Link href={whatsappUrl} target="_blank">
          <FaWhatsapp className='w-8 h-8 mx-2 bg-gray-50 hover:bg-gray-200 p-1 rounded-full shadow-lg'/>
        </Link>
      </div>
    </div>
  )
}

export default ShareBlog;
