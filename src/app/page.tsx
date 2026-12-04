import CaseStudy from "@/components/CaseStudy/CaseStudy";
import FormRequest from "@/components/FormRequest/FormRequest";

import PaymentGateway from "@/components/PaymentGateway/PaymentGateway";
import PaymentGatewayTwo from "@/components/PaymentGateway/PaymentGatewayTwo";
import Service from "@/components/Service/Service";
import Slider from "@/components/Slider/Slider";
import Testimonial from "@/components/Testimonial/Testimonial";

import serviceData from "@/data/service.json";
import blogData from "@/data/blog.json";
import Blog from "@/components/Blog/Blog";
import Partner from "@/components/Partner/Partner";


export default function Home() {
  return (
    <>
      <main className="content">
        <Slider />
        <Service data={serviceData} />
        <PaymentGateway />
        <CaseStudy />
        <PaymentGatewayTwo />
        <FormRequest />
        <Testimonial />
        <Blog data={blogData} />
        <div className="lg:mt-[100px] sm:mt-16 mt-10">
          <Partner />
        </div>       
      </main>
</>
  );
}
