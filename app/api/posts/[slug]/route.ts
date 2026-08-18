import { NextResponse } from "next/server";
import { POST_MOCK } from "@/lib/mock/posts";

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }
) {
    const { slug } = await params;
    const post_retornado = POST_MOCK.find((post) => post.slug === slug);
    return NextResponse.json(post_retornado);
}