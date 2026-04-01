"use client";

import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";
import { Post } from "@/types/post.type";

export function EditPost({ post }: { post: Post }) {
  const [title, setTitle] = useState(post.title);
  const router = useRouter();

  const handleUpdate = async () => {
    await api.put(`/posts/${post.id}`, { title });
    router.refresh();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Sửa</Button>
      </DialogTrigger>

      <DialogContent className="space-y-3">
        <h2>Sửa bài viết</h2>

        <Input value={title} onChange={(e) => setTitle(e.target.value)} />

        <Button onClick={handleUpdate}>Cập nhật</Button>
      </DialogContent>
    </Dialog>
  );
}
