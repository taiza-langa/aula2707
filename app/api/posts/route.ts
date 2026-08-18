import { NextResponse } from "next/server";
import { POST_MOCK } from "@/lib/mock/posts";

export async function GET() {
    return NextResponse.json(POST_MOCK);
}