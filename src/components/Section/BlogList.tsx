
import Image from "next/image";
import Link from "next/link";
import * as Icon from "@phosphor-icons/react/dist/ssr";
import { Blog } from "@/types/Blog";

interface BlogListProps {
  data: Blog[];
}

const categories = [
  "payment solution",
  "personal finance",
  "online banking",
  "financial planning",
];

const getSlug = (item: Blog) =>
  item.title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const BlogList = ({ data }: BlogListProps) => {
  const blogs = data ?? [];

  return (
    <section className="list-blog py-10 sm:py-16 lg:py-[100px]">
      <div className="container">
        <div className="flex flex-col gap-y-10 lg:flex-row">

          {/* Blog List */}
          <div className="w-full lg:w-2/3">
            <div className="list flex flex-col gap-y-10">

              {blogs.slice(0, 5).map((item) => (
                <Link
                  key={item.id}
                  className="blog-item flex flex-col gap-y-5 gap-7 md:flex-row md:items-center"
                  href={`/blog/blog-details/${getSlug(item)}`}
                >
                  {/* Blog Image */}
                  <div className="w-full md:w-1/2">
                    <div className="bg-img w-full overflow-hidden rounded-2xl">
                      <Image
                        width={600}
                        height={400}
                        className="block h-auto w-full object-cover"
                        src={item.img}
                        alt={item.title}
                      />
                    </div>
                  </div>

                  {/* Blog Information */}
                  <div className="w-full md:w-1/2">
                    <span className="caption2 inline-block rounded-full bg-slate-100 px-3 py-1 capitalize">
                      {item.category}
                    </span>

                    <h2 className="heading6 mt-2">
                      {item.title}
                    </h2>

                    <div className="date mt-2 flex items-center gap-4">
                      <div className="author caption2 text-secondary">
                        By{" "}
                        <span className="text-onsurface">
                          {item.author}
                        </span>
                      </div>

                      <div className="item-date flex items-center">
                        <Icon.CalendarBlank weight="bold" />
                        <span className="caption2 ml-1">
                          {item.date}
                        </span>
                      </div>
                    </div>

                    <p className="body3 mt-4 pb-4 text-secondary">
                      {item.desc}
                    </p>

                    <span className="read font-bold underline">
                      Read More
                    </span>
                  </div>
                </Link>
              ))}

              {blogs.length === 0 && (
                <p className="text-secondary">
                  No blogs available.
                </p>
              )}

            </div>
          </div>

          {/* Sidebar */}
          <aside className="w-full lg:w-1/3 lg:pl-[55px]">

            {/* Search */}
            <div className="search-block relative h-[50px] rounded-lg bg-slate-100">
              <input
                className="h-full w-full rounded-lg bg-transparent pl-4 pr-12 outline-none"
                type="search"
                placeholder="Search"
                aria-label="Search blogs"
              />

              <Icon.MagnifyingGlass
                className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-xl"
              />
            </div>

            {/* Categories */}
            <div className="cate-block mt-6 md:mt-10">
              <h3 className="heading6">
                Blog Category
              </h3>

              <div className="list-nav mt-4">
                {categories.map((category) => (
                  <Link
                    key={category}
                    className="nav-item block"
                    href={`/blog?category=${encodeURIComponent(category)}`}
                  >
                    <div className="text-button mt-2 text-secondary capitalize">
                      {category}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Recent Posts */}
            <div className="recent-post-block mt-6 md:mt-10">
              <h3 className="recent-post-heading heading7">
                Recent Post
              </h3>

              <div className="list-recent-post mt-4 flex flex-col gap-6">
                {blogs.slice(0, 3).map((item) => (
                  <Link
                    key={item.id}
                    className="recent-post-item flex cursor-pointer items-start gap-4"
                    href={`/blog/blog-details/${getSlug(item)}`}
                  >
                    <div className="item-img relative h-20 w-20 shrink-0 overflow-hidden rounded">
                      <Image
                        width={80}
                        height={80}
                        src={item.img}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="item-infor w-full">
                      <div className="item-date flex items-center">
                        <Icon.CalendarBlank weight="bold" />
                        <span className="caption2 ml-1">
                          {item.date}
                        </span>
                      </div>

                      <div className="item-title mt-1">
                        {item.title}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

          </aside>
        </div>
      </div>
    </section>
  );
};

export default BlogList;
