// app/posts/[id]/page.tsx
import { api } from "@/lib/api";
import { Post } from "@/types/post.type";
import Link from "next/link";

type Props = {
  params: Promise<{ id: string }>;
};

async function getPost(id: number): Promise<Post> {
  try {
    const res = await api.get(`/posts/${id}`);
    return res.data;
  } catch {
    throw new Error("Có lỗi khi tải bài viết");
  }
}

export default async function PostDetailPage({ params }: Props) {
  const { id } = await params;
  const post = await getPost(+id);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/posts"
          className="text-sm text-gray-500 hover:text-blue-600 transition"
        >
          ← Quay lại danh sách
        </Link>

        <div className="mt-4 bg-white p-8 rounded-2xl shadow-sm border space-y-6">
          <h1 className="text-3xl font-bold text-gray-900 leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 text-sm text-gray-500 border-b pb-4">
            <span>👁 {post.views} lượt xem</span>
            <span>👍 {post.reactions.likes} likes</span>
            <span>👎 {post.reactions.dislikes} dislikes</span>
          </div>

          <div className="text-gray-700 leading-7 text-[16px]">{post.body}</div>

          <div className="flex flex-wrap gap-2 pt-4 border-t">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-gray-100 px-3 py-1 rounded-full text-gray-600"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
