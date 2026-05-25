import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";
import { getBlogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog",
  description: "Travel insights, destination guides, and tips from the NOMA TRAVEL team.",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const [featured, ...rest] = posts;

  return (
    <div className="bg-cream pt-24 pb-20">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <h1 className="font-serif text-4xl md:text-5xl">Travel Insights & Guides</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate">
          Expert advice, destination guides, and stories from the trail.
        </p>

        {featured && (
          <Link href={`/blog/${featured.slug}`} className="group mt-12 block overflow-hidden rounded-xl bg-white shadow-sm">
            <div className="grid lg:grid-cols-2">
              {featured.cover_image && (
                <div className="relative aspect-[16/9] lg:aspect-auto lg:min-h-[320px]">
                  <Image src={featured.cover_image} alt={featured.title} fill className="object-cover transition-transform group-hover:scale-105" sizes="50vw" />
                </div>
              )}
              <div className="flex flex-col justify-center p-8 lg:p-12">
                <span className="text-xs font-semibold uppercase tracking-wider text-earth">Featured</span>
                {featured.category && (
                  <span className="mt-2 text-xs text-slate">{featured.category}</span>
                )}
                <h2 className="mt-2 font-serif text-2xl group-hover:text-forest md:text-3xl">{featured.title}</h2>
                {featured.excerpt && <p className="mt-4 text-slate">{featured.excerpt}</p>}
                <div className="mt-6 flex items-center gap-4 text-sm text-slate">
                  {featured.author_name && <span>{featured.author_name}</span>}
                  {featured.published_at && (
                    <span>{format(new Date(featured.published_at), "MMM d, yyyy")}</span>
                  )}
                  {featured.read_time_minutes && <span>{featured.read_time_minutes} min read</span>}
                </div>
              </div>
            </div>
          </Link>
        )}

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="group overflow-hidden rounded-xl bg-white shadow-sm">
              {post.cover_image && (
                <div className="relative aspect-[16/10]">
                  <Image src={post.cover_image} alt={post.title} fill className="object-cover transition-transform group-hover:scale-105" sizes="33vw" />
                </div>
              )}
              <div className="p-6">
                {post.category && (
                  <span className="text-xs font-semibold uppercase tracking-wider text-earth">{post.category}</span>
                )}
                <h3 className="mt-2 font-serif text-xl group-hover:text-forest">{post.title}</h3>
                {post.excerpt && <p className="mt-2 line-clamp-2 text-sm text-slate">{post.excerpt}</p>}
                <div className="mt-4 flex items-center gap-3 text-xs text-slate">
                  {post.author_name && <span>{post.author_name}</span>}
                  {post.published_at && (
                    <span>{format(new Date(post.published_at), "MMM d, yyyy")}</span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
