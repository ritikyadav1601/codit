import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "@/lib/blog-data";
import { buttonVariants } from "@/components/ui/button";

export function BlogCard({
  post,
  priority = false,
}: {
  post: BlogPost;
  priority?: boolean;
}) {
  return (
    <article
      id={post.slug}
      className="min-w-0 overflow-hidden rounded-[10px] bg-white"
    >
      <div className="relative aspect-364/231 overflow-hidden rounded-[20px] bg-[#d9d9d9]">
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          priority={priority}
          sizes="(max-width:639px) calc(100vw - 40px),(max-width:1023px) 46vw,364px"
          className="object-cover"
        />
      </div>
      <div className="pt-5">
        <h2 className="font-heading text-xl font-bold leading-normal text-navy sm:text-2xl">
          {post.title}
        </h2>
        <p className="mt-2 text-sm leading-6 text-black/65 sm:text-base">
          {post.excerpt}
        </p>
        <Link
          href={`/blog/${post.slug}`}
          className={buttonVariants({
            variant: "text",
            className: "mt-5 text-sm sm:text-base",
          })}
        >
          Learn More <ArrowRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}
