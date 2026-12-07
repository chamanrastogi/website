"use client";
import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getGetwayOne } from "@/app/services/getwayOneService";
import { GatewayOne } from "@/types/GatewayOne";

const PaymentGateway = () => {
  const ref = useRef(null);
  const [data,setData] =useState<GatewayOne>();
   const [error, setError] = useState("");

  useEffect(() => {
     const fetchGetwayOne = async () => {
       try {
         const result = await getGetwayOne();
       //   console.log(result.data);
         setData(result.data);
       } catch (error) {
         setError(
           error instanceof Error ? error.message : "Something went wrong",
         );
       } finally {
         // setLoading(false);
       }
     };
 
     fetchGetwayOne();
   }, []);

  const isInView = useInView(ref, { once: true });

  return (
    <div>
      <section className="payment-gateway-one style-first lg:mt-[100px] sm:mt-16 mt-10 bg-surface relative bg-slate-300">
        <div className="bg-img lg:absolute top-0 left-0 lg:w-1/2 w-full h-full flex-shrink-0">
          <Image
            src={data?.image_url ?? "/images/gateway1.webp"}
            width={5000}
            height={5000}
            alt="img"
            className="w-full h-full object-cover"
            unoptimized
          />
        </div>

        <div className="container w-full lg:py-[150px] pt-14 py-16">
          <div className="w-full flex items-center lg:justify-end" ref={ref}>
            <div
              className="payment-infor lg:w-1/2 xl:pl-20 lg:pl-10"
              style={{
                transform: isInView ? "none" : "translateY(60px)",
                opacity: isInView ? 1 : 0,
                transition: "all 0.7s cubic-bezier(0.17, 0.55, 0.55,1) 0.3s",
              }}
            >
              <div className="heading flex items-center gap-4 max-lg:flex-wrap">
                <div className="flex items-center">
                  <div className="img sm:w-12 w-10 sm:h-12 h-10 rounded-full overflow-hidden bg-line p-0 z-[3]">
                    <Image
                      className="full h-full rounded-full"
                      width={300}
                      height={300}
                      src="/images/avatar3.webp"
                      alt="img"
                    />
                  </div>
                </div>

                <div className="text-button text-secondary">
                 {data?.phone}
                </div>
              </div>

              <div className="text lg:mt-14 mt-5">
                <h3 className="heading3">{data?.title}</h3>
                <div className="body3 text-secondary lg:mt-6 mt-4">
                 {data?.description}
                </div>
              </div>

              <div className="button-block flex items-center max-sm:flex-wrap sm:gap-6 gap-3 lg:mt-12 mt-8 w-fit">
                <Link
                  className="button-main box-shadow bg-blue-700 hover:bg-black text-white bg-blue whitespace-nowrap rounded-full"
                  href="/"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PaymentGateway;
