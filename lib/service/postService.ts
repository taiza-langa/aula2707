import { Post } from "@/types/post";
import { POST_MOCK } from "../mock/posts";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

export async function getPost(): Promise<Post[]> {
    const reponse = await fetch(`${API_URL}/api/posts`, {})
    return reponse.json()
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
    const reponse = await fetch(`${API_URL}/api/posts/${slug}`, {})
    return POST_MOCK.find((post) => post.slug == slug);
}