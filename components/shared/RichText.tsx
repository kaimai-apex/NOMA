import { cn } from "@/lib/utils";

interface RichTextProps {
  content: string;
  className?: string;
}

export function RichText({ content, className }: RichTextProps) {
  return (
    <div
      className={cn(
        "prose prose-slate max-w-none prose-headings:font-serif prose-headings:text-charcoal prose-a:text-forest prose-a:no-underline hover:prose-a:underline",
        className
      )}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}
