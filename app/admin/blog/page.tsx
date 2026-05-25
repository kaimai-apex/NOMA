import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { SEED_BLOG_POSTS } from "@/lib/seed-data";

export default async function AdminBlogPage() {
  const supabase = await createClient();
  const { data: posts } = await supabase
    .from("blog_posts")
    .select("*")
    .order("created_at", { ascending: false });

  const postList = posts?.length ? posts : SEED_BLOG_POSTS;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-serif text-3xl">Blog Posts</h1>
        <Button asChild variant="earth">
          <Link href="/admin/blog/new">New Post</Link>
        </Button>
      </div>

      <div className="mt-8 space-y-4">
        {postList.map((post) => (
          <div key={post.id} className="flex items-center justify-between rounded-xl bg-white p-6 shadow-sm">
            <div>
              <h3 className="font-serif text-lg">{post.title}</h3>
              <p className="text-sm text-slate">
                {post.category} · {post.status}
                {post.published_at && ` · ${format(new Date(post.published_at), "MMM d, yyyy")}`}
              </p>
            </div>
            <span className={`rounded-full px-2 py-0.5 text-xs font-semibold capitalize ${
              post.status === "published" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
            }`}>
              {post.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
