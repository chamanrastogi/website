"use client";
import dynamic from "next/dynamic";

const Slider = dynamic(() => import("./Slider"), {
  ssr: false,
  loading: () => (
    <div className="slider-block">
      <div className="slider-main">
        <div className="slider-item slider-placeholder" aria-busy="true">
          <div className="bg-img bg-slate-200 animate-pulse" />
        </div>
      </div>
    </div>
  ),
});

const SliderSection = () => <Slider />;

export default SliderSection;
