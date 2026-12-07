"use client";
import Partner from "@/components/Partner/Partner";
import Breadcrumb from "@/components/Section/Breadcrumb";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { BlogCategory, BlogPost } from "@/types/Blog";
import { getBlog, getBlogCategories } from "@/app/services/blogService";

const BlogDetails = () => {
  const params = useParams<{ post_slug: string }>();
  const [data, setData] = useState<BlogPost | undefined>();
  const [categoryData, setCategoryData] = useState<BlogCategory[]>();
  const [error, setError] = useState("");
  useEffect(() => {
    const fetchblog = async () => {
      try {
        const result = await getBlog(params.post_slug);
        console.log(params.post_slug);
        setData(result.data);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Something went wrong",
        );
      } finally {
        // setLoading(false);
      }
    };

    fetchblog();
  }, [params.post_slug]);

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const result = await getBlogCategories();
        console.log(result.data);
        setCategoryData(result.data);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Something went wrong",
        );
      } finally {
        // setLoading(false);
      }
    };

    fetchCategory();
  }, []);
  return (
    <div className="overflow-x-hidden">
      <main className="content">
        <Breadcrumb
          link="Blog Details"
          img="/images/header.webp"
          title="Blog Details"
          desc="The jobs report soundly beat expectations, with job gains broadly spread across the economy and about 60% higher"
        />

        <div className="content-detail-block lg:py-[100px] sm:py-16 py-10">
          <div className="container">
            <div className="flex max-xl:flex-col gap-y-8">
              <div className="w-full xl:w-3/4">
                <div className="w-full xl:pr-[80px]">
                  <div className="heading3">{data?.post_title}</div>
                  <div className="bg-img mt-5 mb-5">
                    <Image
                      width={5000}
                      height={5000}
                      className="w-full h-full rounded-xl"
                      src={data?.image_url ?? "/images/assessment.webp"}
                      alt=""
                      unoptimized
                    />
                  </div>
                  <div className="body2 text-secondary mt-4">
                    {data?.long_descp}
                  </div>
                </div>
              </div>

              <div className="w-full xl:w-1/4">
                <div className="more-infor border border-line rounded-xl py-8 px-8">
                  <div className="heading6">Categories</div>

                <div className="list-nav mt-5 flex flex-col gap-2">
  {categoryData?.map((item) => (
    <Link
      key={item.id}
      href={`/blog/category/${item.slug}`}
      className="nav-item group flex items-center justify-between rounded-xl border border-transparent bg-gray-50 px-5 py-4 transition-all duration-300 hover:border-blue-100 hover:bg-blue-50"
    >
      <span className="text-button font-medium capitalize text-gray-600 transition-colors group-hover:text-white">
        {item.blog_category}
      </span>

      <i className="ph ph-arrow-up-right text-lg text-gray-400 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
    </Link>
  ))}
</div>
                </div>

                <div className="ads-block rounded-lg md:mt-10 mt-6 relative">
                  <div className="bg-img">
                    <Image
                      width={5000}
                      height={5000}
                      src="/images/ads.webp"
                      alt=""
                    />
                  </div>

                  <div className="text flex flex-col justify-between absolute left-0 top-0 w-full h-full p-8">
                    <div className="title">
                      <div className="heading5 text-white">Lets Talk</div>
                      <div className="body3 text-white mt-4">
                        If you have project contact us
                      </div>
                    </div>
                    <div className="button-block md:mt-10 mt-6">
                      <Link
                        className="button-main hover:bg-black hover:text-white inline-block bg-white text-button"
                        href="/contact"
                      >
                        Contact Us
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <div className="lg:mt-[100px] sm:mt-16 mt-10">
        <Partner />
      </div>
    </div>
  );
};

export default BlogDetails;
