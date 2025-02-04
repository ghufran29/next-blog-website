"use client";
import { client } from "@/sanity/lib/client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FaArrowRight } from "react-icons/fa";

interface Blog {
  title: string;
  image: string;
  id: number;
  shortdescription: string;
  slug: string;
  category: string;
}

const Blogs = ({ selectedCategory }: { selectedCategory: string }) => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      const query = `
        *[_type == "blog" ${selectedCategory !== "All" ? `&& category == "${selectedCategory}"` : ""}]
        | order(_createdAt desc) {
          title,
          id,
          "image": image.asset->url,
          shortdescription,
          "slug": slug.current,
          category
        }
      `;
      const data = await client.fetch(query);
      setBlogs(data);
      setLoading(false);
    };

    fetchBlogs();
  }, [selectedCategory]); // Run effect whenever `selectedCategory` changes

  return (
    <div className="flex flex-wrap justify-around gap-1 gap-y-8 mt-8 mb-16 xl:mx-24">
      {loading ? (
        <p className="text-center text-gray-500">Loading blogs...</p>
      ) : blogs.length > 0 ? (
        blogs.map((blog) => (
          <Link href={`/blogs/${blog.slug}`} key={blog.id}>
            <div className="max-w-[330px] sm:max-m-[300px] bg-white border border-black hover:shadow-[-7px_7px_0px_#000]">
              <Image
                src={blog.image}
                width={600}
                height={600}
                alt={blog.title}
                className="h-[200px] border-b border-black object-fill"
              />
              <p className="ml-5 mt-5 px-1 inline-block bg-black text-white text-sm">
                {blog.category}
              </p>
              <div className="p-5">
                <h5 className="mb-2 text-lg font-medium tracking-tight text-gray-900">
                  {blog.title}
                </h5>
                <p className="mb-3 text-sm tracking-tight text-gray-700">
                  {blog.shortdescription}
                </p>
                <div className="inline-flex items-center py-2 font-semibold text-center hover:scale-105">
                  Read more <FaArrowRight className="ml-2 w-5" />
                </div>
              </div>
            </div>
          </Link>
        ))
      ) : (
        <p className="text-center text-gray-500">No blogs found for this category.</p>
      )}
    </div>
  );
};

export default Blogs;
