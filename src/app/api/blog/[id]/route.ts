import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// 記事詳細取得
export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    const post = await prisma.post.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!post) {
      return NextResponse.json(
        { message: "Not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Success",
      post,
    });
  } catch (error) {
    return NextResponse.json(
      {
        message: "Error",
        detail: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}

// 記事編集
export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const { title, content } = await request.json();

    if (!title || !content) {
      return NextResponse.json(
        { message: "Title and content are required" },
        { status: 400 }
      );
    }

    const post = await prisma.post.update({
      where: {
        id: Number(id),
      },
      data: {
        title,
        content,
      },
    });

    return NextResponse.json({
      message: "Update Success",
      post,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Error",
        detail: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}

// 記事削除
export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;

    // 存在確認（任意）
    const existingPost = await prisma.post.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!existingPost) {
      return NextResponse.json(
        { message: "Not found" },
        { status: 404 }
      );
    }

    await prisma.post.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json({
      message: "Delete Success",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Error",
        detail: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}