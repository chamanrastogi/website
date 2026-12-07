"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import * as Icon from "@phosphor-icons/react/dist/ssr";
import "swiper/css/bundle";
import type { Slider as SliderType } from "@/types/Slider";
import { useState, useEffect } from "react";
import { getSliders } from "@/app/services/sliderServices";
import SliderItem from "./item/SliderItem";

const Slider = () => {
  const [data, setData] = useState<SliderType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSlider = async () => {
      try {
        const result = await getSliders();
        setData(result.data.data);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Something went wrong",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSlider();
  }, []);

  return (
    <div className="slider-block">
      <div className="prev-arrow items-center justify-center">
        <Icon.CaretLeft className="text-white heading6" weight="bold" />
      </div>

      <div className="slider-main">
        {loading ? (
          <div className="slider-item slider-placeholder" aria-busy="true">
            <div className="bg-img bg-slate-200 animate-pulse" />
          </div>
        ) : error || data.length === 0 ? (
          <div className="slider-item slider-placeholder">
            <div className="bg-img bg-slate-900 flex items-center justify-center">
              <div className="container">
                <div className="heading3 text-white">
                  {error || "No slides available"}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <Swiper
            spaceBetween={0}
            slidesPerView={1}
            navigation={{
              prevEl: ".prev-arrow",
              nextEl: ".next-arrow",
            }}
            loop={true}
            pagination={{ clickable: true }}
            speed={400}
            modules={[Pagination, Autoplay, Navigation]}
            className="h-full relative"
            autoplay={{
              delay: 4000,
            }}
          >
            {data.map((slider, index) => (
              <SwiperSlide key={slider.id}>
                <SliderItem slider={slider} isFirst={index === 0} />
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>

      <div className="next-arrow items-center justify-center">
        <Icon.CaretRight className="text-white heading6" weight="bold" />
      </div>
    </div>
  );
};

export default Slider;
