import { api } from "@/lib/api";
import { Post } from "@/types/post.type";
import { PostItem } from "./PostItem";

type Props = {
  query?: string;
};

const getPosts = async (query?: string): Promise<Post[]> => {
  try {
    if (query) {
      const res = await api.get(`/posts/search?q=${query}`);
      return res.data.posts;
    }
    const res = await api.get("/posts");
    return res.data.posts;
  } catch {
    throw new Error("Có lỗi khi tải danh sách bài viết");
  }
};

export default async function PostList({ query }: Props) {
  const posts = await getPosts(query);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.length === 0 ? (
        <p className="col-span-full text-center text-gray-500">
          Không tìm thấy bài viết
        </p>
      ) : (
        posts.map((post) => <PostItem key={post.id} post={post} />)
      )}
    </div>
  );
}
