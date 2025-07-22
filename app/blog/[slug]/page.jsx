"use client";
import { useState, useEffect, useRef } from "react";
import { getBlogs } from "@/utils/api";

export default async function Page({ params }) {
  const { slug } = params;
  const blog = await getBlogs(slug);

  if (!blog) return <div>Post No Encontrado</div>;

  const { blog_title, content } = blog.attributes;

  return (
    <div className="w-full h-screen flex flex-col space-y-6 justify-center">
      <div className="w-full h-[680px] justify-items-center place-content-center bg-[url('https://res.cloudinary.com/dwjc5oivl/image/upload/v1750797327/punto-sur_3_zpd3eg.jpg')] bg-cover bg-center">
        <h2 className="product-heading text-black">{blog_title}</h2>
      </div>
      <div className="container block px-6 space-y-5 justify-center">
        {content &&
          content
            .split("\n\n") // double newlines as paragraph breaks
            .map((paragraph, index) => (
              <p key={index} >
                {paragraph}
              </p>
            ))}
      </div>
    </div>
  );
}
