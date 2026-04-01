"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

import { Post } from "@/types/post.type";
import { EditPost } from "./EditPost";
import { DeletePost } from "./DeletePost";
import Link from "next/link";

export function PostItem({ post }: { post: Post }) {
  const router = useRouter();

  return (
    <div className="flex flex-col h-full">
      <div className="space-y-2">
        <Link href={`/posts/${post.id}`}>
          <h2 className="font-semibold text-gray-800 hover:text-blue-600 transition line-clamp-2">
            {post.title}
          </h2>
        </Link>

        <p className="text-gray-600 text-sm line-clamp-3">{post.body}</p>
      </div>

      <div className="flex items-center justify-between mt-auto pt-3 border-t">
        <Button size="sm" onClick={() => router.push(`/posts/${post.id}`)}>
          Chi tiết
        </Button>

        <div className="flex gap-2">
          <EditPost post={post} />
          <DeletePost postId={post.id} />
        </div>
      </div>
    </div>
  );
}
