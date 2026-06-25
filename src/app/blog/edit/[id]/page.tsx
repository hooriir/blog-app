"use client"

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { use, useEffect, useRef } from "react"; 
import toast, { Toaster } from "react-hot-toast";


const deleteBlog = async(id: number) => {
    const res = await fetch(`http://localhost:3000/api/blog/${id}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        },
        
      });

      return res.json();
};

const editBlog = async(
    title: string | undefined, 
    content: string | undefined,
    id: number
) => {
    const res = await fetch(`http://localhost:3000/api/blog/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({title, content, id}),
        
      });

      return res.json();
};

const GetBlogById = async(id: number) => {
    const res = await fetch(`http://localhost:3000/api/blog/${id}`);
    const data = await res.json();
      return data.post;
};



const EditPost = ({
    params,
  }: {
    params: Promise<{ id: string }>;
  }) => {
    const { id } = use(params);
    const router = useRouter();
    const titleRef = useRef<HTMLInputElement | null>(null);
    const contentRef = useRef<HTMLTextAreaElement | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
      
        
          toast.loading("投稿中です・・・", { id: "1" });
      
          await editBlog(
            titleRef.current?.value,
            contentRef.current?.value,
            Number(id)
          );
      
          toast.success("編集に成功しました", {
            id: "1",
          });
      
          router.push("/");
          router.refresh();
        
        
      };

      const handleDelete = async () => {
        try {
          toast.loading("削除中です・・・", {
            id: "delete",
          });
      
          await deleteBlog(Number(id));
      
          toast.success("削除しました", {
            id: "delete",
          });
      
          router.push("/");
          router.refresh();
        } catch (error) {
          toast.error("削除に失敗しました", {
            id: "delete",
          });
        }
      };

      useEffect(() => {
        const fetchPost = async () => {
          try {
            const data = await GetBlogById(Number(id));
      
            if (titleRef.current) {
              titleRef.current.value = data.title;
            }
      
            if (contentRef.current) {
              contentRef.current.value = data.content;
            }
          } catch (error) {
            console.error(error);
      
            toast.error("記事の取得に失敗しました");
          }
        };
      
        fetchPost();
      }, [id]);

    return (
        <>
        <Toaster />
  <div className="w-full m-auto flex my-4">
    <div className="flex flex-col justify-center items-center m-auto">
      <p className="text-2xl text-slate-500 font-bold p-3">ブログの編集 🚀</p>
      <form onSubmit={handleSubmit}>
        <input
        ref={titleRef}
          placeholder="タイトルを入力"
          type="text"
          className="rounded-md px-4 w-full py-2 my-2 border"
        />
        <textarea
        ref={contentRef}
          placeholder="記事詳細を入力"
          className="rounded-md px-4 py-2 w-full my-2 border"
        ></textarea>
        <button className="font-semibold px-4 py-2 shadow-xl bg-slate-500 text-slate-100 rounded-lg m-auto hover:bg-slate-100 hover:text-slate-500">
          更新
        </button>
        <button 
        type="button"
        onClick={handleDelete}
        className="ml-2 font-semibold px-4 py-2 shadow-xl bg-red-400 rounded-lg m-auto hover:bg-slate-100">
          削除
        </button>
      </form>
    </div>
  </div>
  <div className="mt-4 text-center">
  <Link
    href="/"
    className="font-semibold px-4 py-2 shadow-xl bg-blue-500 text-white rounded-lg hover:bg-blue-600"
  >
    TOPへ戻る
  </Link>
</div>
</>
    )
};

export default EditPost;