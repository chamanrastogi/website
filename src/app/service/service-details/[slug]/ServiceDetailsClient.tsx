"use client";
import Partner from "@/components/Partner/Partner";
import Breadcrumb from "@/components/Section/Breadcrumb";
import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/types/Service";
import { getService } from "@/app/services/service";

const ServiceDetails = () => {
  const params = useParams<{ slug: string }>();
  const [data, setData] = useState<Service>();
  const [error, setError] = useState("");
  useEffect(() => {
    const fetchService = async () => {
      try {
        const result = await getService(params.slug);
        // console.log(result);
        setData(result.data);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Something went wrong",
        );
      } finally {
        // setLoading(false);
      }
    };

    fetchService();
  }, [params.slug]);
  return (
    <div className="overflow-x-hidden">
      <main className="content">
        <Breadcrumb
          link="Our Services Details"
          img="/images/header.webp"
          title="Our Services Details"
          desc="The jobs report soundly beat expectations, with job gains broadly spread across the economy and about 60% higher"
        />

        <div className="content-detail-block lg:py-[100px] sm:py-16 py-10">
          <div className="container">
            <div className="flex max-xl:flex-col gap-y-8">
              <div className="w-full xl:w-3/4">
                <div className="w-full xl:pr-[80px]">
                  <div className="heading3">{data?.service_name}</div>
                  <div className="bg-img mt-5 mb-5">
                    <Image
                      width={1200}
                      height={800}
                      className="w-full h-full rounded-xl"
                      src={data?.image_url || "/images/header.webp"}
                      alt={data?.service_name || "Service image"}
                      unoptimized
                    />
                  </div>
                  <div className="body2 text-secondary mt-4">
                    {data?.service_desc}
                  </div>
                </div>
              </div>

              <div className="w-full xl:w-1/4">
                <div className="more-infor border border-line rounded-xl py-8 px-8">
                  <div className="heading6">The best our Services</div>
                  <div className="body3 text-secondary mt-2">
                    Lorem Ipsum passages, and more recently with desktop
                  </div>

                  <div className="list-nav mt-4">
                    <Link
                      className="nav-item rounded-lg flex-between p-12"
                      href="/"
                    >
                      <div className="text-button text-secondary">
                        payment solution
                      </div>
                    </Link>

                    <Link
                      className="nav-item rounded-lg flex-between p-12"
                      href="/"
                    >
                      <div className="text-button text-secondary">
                        personal finance
                      </div>
                    </Link>

                    <Link
                      className="nav-item rounded-lg flex-between p-12"
                      href="/"
                    >
                      <div className="text-button text-secondary">
                        online banking
                      </div>
                    </Link>

                    <Link
                      className="nav-item rounded-lg flex-between p-12"
                      href="/"
                    >
                      <div className="text-button text-secondary">
                        financial planning
                      </div>
                    </Link>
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
                      <div className="heading5 text-white">Let&apos;s Talk</div>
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

export default ServiceDetails;
