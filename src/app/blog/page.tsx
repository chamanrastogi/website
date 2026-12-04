import Partner from "@/components/Partner/Partner";
import Breadcrumb from "@/components/Section/Breadcrumb";

import blogData from "@/data/blog.json";

import BlogList from "@/components/Section/BlogList";

const BlogPage = () => {
  return (
    <div className="overflow-x-hidden">
      <main className="content">
        <Breadcrumb
          link="Blog"
          img="/images/header.webp"
          title="Blog"
          desc=""
        />
        <BlogList data={blogData} />
      </main>

      <div className="lg:mt-[100px] sm:mt-16 mt-10">
        <Partner />
      </div>
    </div>
  );
};

export default BlogPage;
