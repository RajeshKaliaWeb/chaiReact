import { wpApiUrl, readApiJson } from "../../services/api.js";
import React from "react";
import { useLoaderData } from "react-router";
import siam from "../../assets/images/profile.webp";

function About() {

    const page = useLoaderData();

const featuredImage =
    page._embedded?.["wp:featuredmedia"]?.[0];

const titledItems = page.acf?.titled_item || [];

    return (
        <>
            <section className="w-[95%] md:w-[90%] lg:w-4/5 mx-auto mt-8">

                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 flex flex-col md:flex-row md:items-start gap-4">

                    <figure className="group relative overflow-hidden bg-black text-white w-4/5 md:w-1/3 max-w-[310px] mx-auto md:mx-0 md:mt-10">

                        <img
                            src={featuredImage?.source_url || siam}
                            alt={featuredImage?.alt_text || "Al Siam"}
                            className="w-full transition duration-300"
                        />

                        <div className="absolute inset-0 flex items-start justify-end p-6 opacity-0 group-hover:opacity-100 bg-gradient-to-tr from-black via-black/20 to-black/80 transition duration-500">

                            <h2 className="text-right uppercase font-normal">
                                Welcome to{" "}
                                <span className="font-extrabold">
                                    Al Siam World
                                </span>
                            </h2>

                        </div>

                        <a
                            href="#"
                            className="absolute inset-0"
                            aria-label="Welcome to Al Siam World"
                        ></a>

                    </figure>

                    <div className="md:w-[60%] md:ml-auto px-5 py-2.5 font-arial">

                        {/* Dynamic Page Title */}
                        <h2
                            className="w-2/5 min-w-fit text-2xl font-bold text-indigo-700 border-b-[3px] border-white mb-2.5"
                            dangerouslySetInnerHTML={{
                                __html: page.title.rendered
                            }}
                        />

                        {/* Dynamic Gutenberg Content */}
                        <div
                            className="text-justify mb-8 leading-[25px] text-[#444]"
                            dangerouslySetInnerHTML={{
                                __html: page.content.rendered
                            }}
                        />
                        {/* ACF Some Content */}
{page.acf?.some_content && (
    <div
        className="bg-amber-100 p-4 mb-5 leading-[25px] text-[#444]"
        dangerouslySetInnerHTML={{
            __html: page.acf.some_content
        }}
    />
)}

{/* ACF Repeater Items */}
{Array.isArray(titledItems) && titledItems.length > 0 && (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">

        {titledItems.map((item, index) => (
            <div
                key={index}
                className="bg-white p-4 rounded-lg border border-gray-200"
            >
                <h3 className="text-xl font-bold text-indigo-700 mb-2">
                    {item.title_name}
                </h3>

                <p className="text-[#444] leading-[25px]">
                    {item.title_content}
                </p>
            </div>
        ))}

    </div>
)}

                        <button className="rounded-full px-8 py-2.5 text-white bg-indigo-600 font-bold uppercase hover:bg-white hover:text-black transition duration-500">
                            Hire Me
                        </button>

                    </div>

                </div>

            </section>
        </>
    );
}

export default About;

export async function aboutLoader({ request }) {
    const response = await fetch(wpApiUrl('/wp/v2/pages/47?_embed'), { signal: request.signal });
    if (!response.ok) throw new Response('Unable to load About page', { status: response.status });
    return readApiJson(response, 'WordPress About API');
}
