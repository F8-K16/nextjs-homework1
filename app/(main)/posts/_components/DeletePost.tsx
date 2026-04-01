"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";

export function DeletePost({ postId }: { postId: number }) {
  const router = useRouter();

  const handleDelete = async () => {
    await api.delete(`/posts/${postId}`);
    router.refresh();
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">Xoá</Button>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <p>Bạn có chắc muốn xoá?</p>

        <div className="flex justify-end gap-2">
          <AlertDialogCancel>Huỷ</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete}>Xoá</AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
