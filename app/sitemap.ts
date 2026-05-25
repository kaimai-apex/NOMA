import type { MetadataRoute } from "next";
import { getAllBlogSlugs } from "@/lib/data";
import { getAllBucketSlugs } from "@/lib/journey-buckets";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nomatravel.com";

  const staticPages = [
    "",
    "/tours",
    "/destinations",
    "/destinations/nepal",
    "/destinations/bhutan",
    "/about",
    "/blog",
    "/contact",
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const [bucketSlugs, blogSlugs] = await Promise.all([
    Promise.resolve(getAllBucketSlugs()),
    getAllBlogSlugs(),
  ]);

  const tourPages = bucketSlugs.map((slug) => ({
    url: `${siteUrl}/tours/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const blogPages = blogSlugs.map((slug) => ({
    url: `${siteUrl}/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...tourPages, ...blogPages];
}
