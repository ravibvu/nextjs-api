import { NextResponse } from "next/server";

export async function GET(request, content) {
    const data = await content.params;
    return NextResponse.json({ result: data.student, status: 200 });
}