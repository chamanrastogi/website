"use client";
import { useInView } from "framer-motion";
import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import * as Icon from "@phosphor-icons/react/dist/ssr";
import { GatewayTwo } from "@/types/GatewayTwo";
import { getGetwayTwo } from "@/app/services/getwayTwoService";

const PaymentGatewayTwo = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [data, setData] = useState<GatewayTwo>();
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchGetwayTwo = async () => {
      try {
        const result = await getGetwayTwo();
       // console.log(result.data);
        setData(result.data);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Something went wrong",
        );
      } finally {
        // setLoading(false);
      }
    };

    fetchGetwayTwo();
  }, []);
  return (
    <div>
      <section
        className="payment-gateway-one style-second lg:mt-[100px] sm:mt-16 mt-10"
        ref={ref}
      >
        <div className="container">
          <div className="content flex items-center gap-8">
            <div className="w-full xl:w-5/12 flex flex-col gap-y-6">
              <h3 className="heading3">Payment Gateway Services</h3>
              <div className="body3 text-secondary">
                Get personalized financial advice to help reach your financial
                goals.Get personalized financial advice to help reach your
                financial goals.
              </div>

              <div className="button-block">
                <Link
                  className="button-main bg-black hover:bg-black text-white bg-blue  rounded-full"
                  href="/"
                >
                  Get Started
                </Link>
              </div>
            </div>

            <div className="w-11/12 xl:w-7/12">
              <div
                className="right pl-10"
                style={{
                  transform: isInView ? "none" : "translateY(60px)",
                  opacity: isInView ? 1 : 0,
                  transition: "all 0.7s cubic-bezier(0.17, 0.55, 0.55,1) 0.3s",
                }}
              >
                <div className="bg-img">
                  <Image
                    src={data?.image_url ?? "/images/gateway2-bg.webp"}
                    width={5000}
                    height={5000}
                    alt="img"
                    className="w-full h-full object-cover"
                    unoptimized
                  />
                </div>
                <div className="feature-item py-4 px-6 rounded-2xl bg-white inline-flex items-center gap-4 box-shadow">
                  <i className="icon-list text-2xl p-4 rounded-2xl bg-red-400"></i>
                  <div className="text">
                    <div className="heading7">{data?.project}</div>
                    <div className="heading7 text-secondary">Projects</div>
                  </div>
                </div>

                <div className="feature-item py-4 px-6 rounded-2xl bg-white inline-flex items-center gap-4 box-shadow">
                  <Icon.Star
                    weight="fill"
                    className="text-yellow-600 text-3xl"
                  />
                  <div className="text">
                    <div className="heading7">{data?.review}</div>
                    <div className="heading7 text-secondary">Satisfaction</div>
                  </div>
                </div>

                <div className="feature-item py-4 px-6 rounded-2xl bg-white inline-flex items-center gap-4 box-shadow">
                  <i className="icon-user text-2xl p-4 rounded-2xl bg-red-600"></i>
                  <div className="text">
                    <div className="heading7">{data?.project}</div>
                    <div className="heading7 text-secondary">
                      Product Designer
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PaymentGatewayTwo;
