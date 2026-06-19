import Image from "next/image";
import { moodBoardPosts } from "@/lib/data/seed";
import { cn } from "@/lib/utils";

interface MoodBoardGalleryProps {
  limit?: number;
  className?: string;
}

export function MoodBoardGallery({ limit, className }: MoodBoardGalleryProps) {
  const posts = limit ? moodBoardPosts.slice(0, limit) : moodBoardPosts;

  return (
    <div
      className={cn(
        "masonry columns-2 gap-gutter md:columns-3 lg:columns-4",
        className,
      )}
    >
      {posts.map((post) => (
        <figure key={post.id} className="overflow-hidden rounded-lg shadow-ambient">
          <Image
            src={post.image}
            alt={post.alt}
            width={500}
            height={650}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="h-auto w-full object-cover"
          />
          <figcaption className="bg-surface-container-lowest px-4 py-3 font-sans text-label-sm text-on-surface-variant">
            {post.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
