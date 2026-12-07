"use client";
import { useInView } from "framer-motion";
import React, { useRef, useState,useEffect } from "react";
import ServiceItem from "./Item/ServiceItem";
import type{ Service } from "@/types/Service";
import { getServices } from "@/app/services/service";

const Service = () => {
  const [data, setData] = useState<Service[]>([]);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const [error, setError] = useState("");
   useEffect(() => {
      const fetchSlider = async () => {
        try {
          const result = await getServices();
          setData(result.data.data);
        } catch (error) {
          setError(
            error instanceof Error ? error.message : "Something went wrong",
          );
        } finally {
         // setLoading(false);
        }
      };
  
      fetchSlider();
    }, []);
  return (
    <div>
      <section
        className="service-block lg:mt-[100px] sm:mt-16 mt-10 mb-6"
        ref={ref}
      >
        <div className="container">
          <h3 className="heading3 text-center">Our Sevices</h3>
          <div
            className="list-service grid lg:grid-cols-3 sm:grid-cols-2 gap-8 md:mt-10 mt-6 gap-y-10"
            style={{
              transform: isInView ? "none" : "translateY(60px)",
              opacity: isInView ? 1 : 0,
              transition: "all 0.7s cubic-bezier(0.17, 0.55, 0.55,1) 0.3s",
            }}
          >
            {data.map((item, index) => (
              <ServiceItem data={item} key={index} number={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Service;
