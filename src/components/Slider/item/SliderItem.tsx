import { Slider } from "@/types/Slider";
import Image from "next/image";
import Link from "next/link";

interface SliderItemProps {
  slider: Slider;
  isFirst?: boolean;
}

const SliderItem = ({ slider, isFirst = false }: SliderItemProps) => {
  return (
    <div className="slider-item slider-first">
      {/* Background Image */}
      <div className="bg-img">
        <Image
          src={slider.image_url}
          width={4000}
          height={3000}
          alt={slider.heading || "Slider"}
          priority={isFirst}
          unoptimized
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container">
        <div className="text-content flex-column-between">
          {/* Heading */}
          <div className="heading2">
            <div className="relative overflow-hidden">
              <span className="block relative overflow-hidden">
                {slider.heading}
              </span>

              <span
                className="block absolute top-0 left-0 w-full h-full"
                aria-hidden="true"
              >
                {slider.heading}
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="body2 mt-3 text-secondary">{slider.description}</div>

          {/* Button */}
          <div className="button-block md:mt-10 mt-6">
            <Link
              className="button-main bg-blue-700 text-white hover:bg-blue-500"
              href={slider.link || "#"}
            >
              Discover Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SliderItem;
