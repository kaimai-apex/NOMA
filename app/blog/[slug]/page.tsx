import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";
import { RichText } from "@/components/shared/RichText";
import { Button } from "@/components/ui/button";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/data";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.excerpt || undefined,
    openGraph: {
      title: post.title,
      description: post.excerpt || undefined,
      images: post.cover_image ? [{ url: post.cover_image, width: 1200, height: 630 }] : [],
    },
  };
}

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  const allPosts = await getBlogPosts();
  const related = allPosts
    .filter((p) => p.slug !== slug && p.category === post.category)
    .slice(0, 3);

  return (
    <article className="bg-cream pt-24 pb-20">
      {post.cover_image && (
        <div className="relative mx-auto max-w-5xl px-4 lg:px-8">
          <div className="relative aspect-[21/9] overflow-hidden rounded-xl">
            <Image src={post.cover_image} alt={post.title} fill className="object-cover" priority sizes="90vw" />
          </div>
        </div>
      )}

      <div className="mx-auto max-w-3xl px-4 py-12 lg:px-8">
        {post.category && (
          <span className="text-xs font-semibold uppercase tracking-wider text-earth">{post.category}</span>
        )}
        <h1 className="mt-2 font-serif text-4xl md:text-5xl">{post.title}</h1>
        <div className="mt-4 flex items-center gap-4 text-sm text-slate">
          {post.author_name && <span>{post.author_name}</span>}
          {post.published_at && <span>{format(new Date(post.published_at), "MMMM d, yyyy")}</span>}
          {post.read_time_minutes && <span>{post.read_time_minutes} min read</span>}
        </div>

        {post.content && (
          <div className="mt-10">
            <RichText content={post.content} />
          </div>
        )}

        <div className="mt-16 rounded-xl bg-forest p-8 text-center">
          <h3 className="font-serif text-2xl text-white">Ready to Visit?</h3>
          <p className="mt-2 text-cream/80">Turn inspiration into adventure.</p>
          <Button asChild variant="earth" size="lg" className="mt-6">
            <Link href="/tours">Book Your Trip →</Link>
          </Button>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="font-serif text-2xl">Related Posts</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {related.map((p) => (
                <Link key={p.id} href={`/blog/${p.slug}`} className="group">
                  {p.cover_image && (
                    <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
                      <Image src={p.cover_image} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform" sizes="33vw" />
                    </div>
                  )}
                  <h3 className="mt-3 font-serif group-hover:text-forest">{p.title}</h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
