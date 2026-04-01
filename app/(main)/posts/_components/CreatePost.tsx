"use client";

import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";

export function CreatePost() {
  const [title, setTitle] = useState("");
  const router = useRouter();

  const handleCreate = async () => {
    if (!title) return alert("Không được để trống");

    await api.post("/posts/add", {
      title,
      userId: 1,
    });

    setTitle("");
    router.refresh();
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>+ Thêm bài</Button>
      </DialogTrigger>

      <DialogContent className="space-y-3">
        <h2 className="font-bold">Thêm bài viết</h2>

        <Input
          placeholder="Nhập tiêu đề"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <Button onClick={handleCreate}>Lưu</Button>
      </DialogContent>
    </Dialog>
  );
}
