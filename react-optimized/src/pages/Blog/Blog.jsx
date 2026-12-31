import React from "react";
import { wpApiUrl, readApiJson } from "../../services/api.js";
import { useLoaderData, Link, useSearchParams } from "react-router";

function Blog() {
  const { posts, categories } = useLoaderData();
  const [searchParams] = useSearchParams();

  const activeCategory = searchParams.get("category");

  return (
    <div className="flex justify-center p-7 max-[600px]:p-4">
      <div className="flex gap-6 w-full max-w-7xl max-[767px]:flex-col">

        {/* Blog Listing */}
        <div className="flex-1 min-w-0">

          <h1 className="text-3xl font-bold tracking-tight mb-6">Our Blogs</h1>

          <div className="grid grid-cols-2 max-[600px]:grid-cols-1 gap-4">

            {posts.map((post) => {
              const featuredImage =
                post._embedded?.["wp:featuredmedia"]?.[0];

              return (
                <div
                  key={post.id}
                  className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm"
                >

                  {/* Featured Image */}
                  {featuredImage?.source_url && (
                    <figure className="overflow-hidden">
                      <Link
                        to={`/blog/${post.slug}`}
                        className="block"
                      >
                        <img
                          src={featuredImage.source_url}
                          alt={featuredImage.alt_text || "Blog image"}
                          className="w-full h-56 object-cover transition-transform duration-300 hover:scale-105"
                          loading="lazy"
                        />
                      </Link>
                    </figure>
                  )}

                  {/* Blog Content */}
                  <div className="p-4">

                    {/* Blog Title */}
                    <h3 className="text-xl font-semibold mb-3">
                      <Link
                        to={`/blog/${post.slug}`}
                        className="hover:text-indigo-600 transition-colors"
                        dangerouslySetInnerHTML={{
                          __html: post.title.rendered
                        }}
                      />
                    </h3>

                    {/* Blog Excerpt */}
                    <div
                      className="text-gray-600 leading-relaxed"
                      dangerouslySetInnerHTML={{
                        __html: post.excerpt.rendered
                      }}
                    />

                    {/* Read More Button */}
                    <Link
                      to={`/blog/${post.slug}`}
                      className="inline-block mt-4 bg-indigo-600 text-white px-5 py-2 rounded hover:bg-indigo-700 transition-colors"
                    >
                      Read More
                    </Link>

                  </div>
                </div>
              );
            })}

          </div>

          {posts.length === 0 && (
            <p className="text-gray-500">No posts found.</p>
          )}

        </div>

        {/* Category Sidebar */}
        <aside className="w-[280px] shrink-0 max-[767px]:w-full">

          <h3 className="text-xl font-bold mb-4">Categories</h3>

          <ul className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm">

            <li className="border-b">
              <Link
                to="/blog"
                className={`block p-3 hover:bg-gray-100 ${
                  !activeCategory
                    ? "text-indigo-600 font-semibold bg-blue-50"
                    : ""
                }`}
              >
                All Categories
              </Link>
            </li>

            {categories.map((category) => (
              <li
                key={category.id}
                className="border-b last:border-0"
              >
                <Link
                  to={`/blog?category=${category.id}`}
                  className={`flex justify-between p-3 hover:bg-gray-100 ${
                    activeCategory === String(category.id)
                      ? "text-indigo-600 font-semibold bg-blue-50"
                      : ""
                  }`}
                >
                  <span>{category.name}</span>
                  <span>({category.count})</span>
                </Link>
              </li>
            ))}

          </ul>
        </aside>

      </div>
    </div>
  );
}

export default Blog;


// Blog Listing Loader
export const blogloader = async ({ request }) => {

  const baseUrl = "/wp/v2";

  const url = new URL(request.url);

  const categoryId = url.searchParams.get("category");

  const postUrl = categoryId
    ? `${baseUrl}/posts?_embed&categories=${categoryId}&per_page=100`
    : `${baseUrl}/posts?_embed&per_page=100`;

  const [postRes, categoryRes] = await Promise.all([
    fetch(wpApiUrl(postUrl), { signal: request.signal }),
    fetch(wpApiUrl(`${baseUrl}/categories?hide_empty=true&per_page=100`), { signal: request.signal })
  ]);

  if (!postRes.ok) {
    throw new Error("Failed to fetch WordPress data");
  }

  return {
    posts: await readApiJson(postRes, "WordPress posts API"),
    categories: categoryRes.ok ? await readApiJson(categoryRes, "WordPress categories API").catch(() => []) : []
  };
};
