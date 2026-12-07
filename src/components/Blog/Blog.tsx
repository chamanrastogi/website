'use client';
import React, { useEffect, useState } from "react";
import BlogItem from "./Item/BlogItem";
import { BlogPost } from "@/types/Blog";
import { getBlogs } from "@/app/services/blogService";

const Blog = () => {
  const [data, setData] = useState<BlogPost[]>();
  const [error, setError] = useState("");
  useEffect(() => {
    const fetchTestimonail = async () => {
      try {
        const result = await getBlogs();
        console.log(result.data);
        setData(result.data);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Something went wrong",
        );
      } finally {
        // setLoading(false);
      }
    };

    fetchTestimonail();
  }, []);
  return (
    <section className="list-blog three-col lg:mt-[100px] sm:mt-16 mt-10 pb-[100px]">
      <div className="container">
        <h3 className="heading3 text-center">Latest News</h3>
        <div className="list grid lg:grid-cols-3 sm:grid-cols-2 gap-8 md:mt-10 mt-6">
          {data?.slice(0,3).map((item, index) => (
            <BlogItem data={item} key={String(index)} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
