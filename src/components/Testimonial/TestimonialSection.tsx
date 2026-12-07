"use client";
import dynamic from "next/dynamic";

const Testimonial = dynamic(() => import("./Testimonial"), {
  ssr: false,
  loading: () => (
    <div className="testimonial-block bg-slate-100">
      <div className="container">
        <div className="testimonial-main bg-surface lg:pt-20 sm:pt-16 pt-10 lg:pb-12 pb-8 sm:my-16 my-10 lg:rounded-[40px] rounded-2xl">
          <div className="content sm:w-2/3 w-[85%] mx-auto">
            <div className="h-64 sm:h-52 rounded-2xl bg-slate-200 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  ),
});

const TestimonialSection = () => <Testimonial />;

export default TestimonialSection;
