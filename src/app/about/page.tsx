import Partner from "@/components/Partner/Partner";
import AboutSection from "@/components/Section/AboutSection";
import Breadcrumb from "@/components/Section/Breadcrumb";
import Counter from '@/components/Section/Counter';
import Service from '@/components/Service/Service';
import serviceData from '@/data/service.json'

const AboutPage = () => {
  return (
    <div className="overflow-x-hidden">
      <main className="content">
        <Breadcrumb
          link="About Us"
          img="/images/header.webp"
          title="About Us"
          desc="The jobs report soundly beat expectations, with job gains broadly spread across the economy and about 60% higher"
        />
        <AboutSection /> 
        <Counter classname="lg:pb-[50px] sm:pb-16 pb-10" />
        <Service data={serviceData} />
      </main>
      <div className="lg:mt-[100px] sm:mt-16 mt-10" ><Partner /></div>
      
    </div>
  );
};

export default AboutPage;
