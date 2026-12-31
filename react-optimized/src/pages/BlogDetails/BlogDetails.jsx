import React from "react";
import { wpApiUrl, readApiJson } from "../../services/api.js";
import { Link, useLoaderData } from "react-router";
export default function BlogDetails() {
    const { post, categories } = useLoaderData();
    const image = post._embedded?.["wp:featuredmedia"]?.[0];
    return (<div className="flex justify-center p-7 max-[600px]:p-4">
      
      <div className="flex gap-6 w-full max-w-7xl max-[767px]:flex-col">
        
        <article className="flex-1 min-w-0">
          
          <Link to="/blog" className="inline-block mb-5 text-indigo-600 hover:underline">← Back to Blogs</Link>
          
          <h1 className="text-3xl font-bold tracking-tight mb-4" dangerouslySetInnerHTML={{ __html: post.title.rendered }}/>
          
          <p className="text-gray-500 mb-5">
            {new Date(post.date).toLocaleDateString("en-GB")}
          </p>
          
          {image?.source_url && <img src={image.source_url} alt={image.alt_text || ""} className="w-full h-auto rounded-lg mb-6"/>}
          
          <div className="leading-relaxed break-words [&_p]:mb-4 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:my-4 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:my-3 [&_ul]:list-disc [&_ol]:list-decimal [&_ul]:pl-6 [&_ol]:pl-6 [&_img]:max-w-full [&_a]:text-indigo-600 [&_a]:underline" dangerouslySetInnerHTML={{ __html: post.content.rendered }}/>
        
        </article>
        
        <aside className="w-[280px] shrink-0 max-[767px]:w-full">
          
          <h3 className="text-xl font-bold mb-4">Categories</h3>
          
          <ul className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-sm">
            
            <li className="border-b">
              <Link to="/blog" className="block p-3 hover:bg-gray-100">All Categories</Link>
            </li>
            
            {categories.map(category => <li key={category.id} className="border-b last:border-0">
              <Link to={`/blog?category=${category.id}`} className="flex justify-between p-3 hover:bg-gray-100">
                <span>
                  {category.name}
                </span>
                <span>({category.count})</span>
              </Link>
            </li>)}
          
          </ul>
        
        </aside>
      
      </div>
    
    </div>);
}
export const blogDetailsLoader = async ({ params, request }) => {
    const baseUrl = "/wp/v2";
    const [postRes, categoryRes] = await Promise.all([
        fetch(wpApiUrl(`${baseUrl}/posts?slug=${encodeURIComponent(params.slug)}&_embed`), { signal: request.signal }),
        fetch(wpApiUrl(`${baseUrl}/categories?hide_empty=true&per_page=100`), { signal: request.signal })
    ]);
    if (!postRes.ok || !categoryRes.ok)
        throw new Error("Failed to fetch WordPress data");
    const posts = await readApiJson(postRes, "WordPress posts API");
    if (!posts.length)
        throw new Response("Blog not found", { status: 404 });
    return { post: posts[0], categories: await readApiJson(categoryRes, "WordPress categories API") };
};
