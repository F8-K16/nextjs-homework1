import { Suspense } from "react";
import { CreatePost } from "./_components/CreatePost";
import PostList from "./_components/PostList";
import { SearchPost } from "./_components/SearchPost";

type Props = {
  searchParams: Promise<{ q: string }>;
};

export default async function PostPage({ searchParams }: Props) {
  const { q } = await searchParams;
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-gray-800">Danh sách bài viết</h1>

        <SearchPost initialValue={q} />

        <div className="bg-white p-4 rounded-2xl shadow-sm border">
          <CreatePost />
        </div>

        <PostList query={q} />
      </div>
    </div>
  );
}
