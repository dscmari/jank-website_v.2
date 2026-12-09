import { LuSquareArrowOutUpRight } from "react-icons/lu";
import Breadcrumbs from "@/app/components/Breadcrumps";
import { client } from "../../../src/sanity/client";
import { type SanityDocument } from "next-sanity";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Videos, Podcast, Ratgeber rund um SEO, GEO & Ads",
};

const POSTS_QUERY = `*[
  _type == "post"
  && defined(slug.current)
]|order(publishedAt desc){
  _id, 
  title, 
  slug, 
  publishedAt,
  body,
  "imageUrl": image.asset->url,
  "excerpt": array::join(body[0].children[].text, "")
}`;
const options = { next: { revalidate: 30 } };

export default async function Blog() {
  const posts = await client.fetch<SanityDocument[]>(POSTS_QUERY, {}, options);
  console.log(posts.length)

  return (
    <div className="">
      <Breadcrumbs className="hidden md:flex pt-4 px-4 lg:px-32 font-semibold" />
      <div className="pt-12 lg:pl-32 px-4 md:px-16 lg:pt-32 lg:pb-16 lg:max-w-3/4">
        <h1 className="lg:text-start xl:!text-5xl/14">
          Blog: SEO, GEO, Google Ads & ChatGPT Ads
        </h1>
        <h2 className="block">
          In unserem Blog findest Du{" "}
<span className="text-custom-red">Ratgeber</span>,{" "}
<span className="text-custom-red">Podcast-Folgen</span>{" "}
und <span className="text-custom-red">aktuelle Infos</span>{" "} rund um SEO, GEO, Google Ads und ChatGPT Ads.
        </h2>
      </div>
      <div className="grid lg:grid-cols-2 gap-24 lg:gap-12 m-8 mt-24 lg:m-32">
        {posts.map((post) => (
          <div key={post._id} className="bg-custom-white dark rounded-xl">
            <Image
              src={post.imageUrl}
              alt={post.title}
              width={1200}
              height={800}
              className=""
            />
            <div className="mx-4 my-2 flex flex-col items-start">
              <Link
                href={`/${post.slug.current}`}
                className="gap-2 pt-4  underline font-semibold text-lg"
                target="_blank"
              >
                {post.title}
              </Link>
              <p className="text-sm font-light">
                {post.excerpt?.substring(0, 140)}...
              </p>
              <Link
                href={`/${post.slug.current}`}
                className="flex gap-2 pt-4 items-center text-sm font-semibold"
                target="_blank"
              >
                Zum Post
                <LuSquareArrowOutUpRight />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
