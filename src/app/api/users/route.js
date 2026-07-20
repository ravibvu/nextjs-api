import { user } from "@/util/db";
import { NextResponse } from "next/server";

// export async function GET(request) {
//     return NextResponse.json({ message: "Hello Next.js..!!", status: 201 });
// }

export async function GET(request) {
    const data = user;
    return NextResponse.json({ data, status: 200 })
}

export async function POST(request) {
    const payload = await request.json();
    if (!payload.name || !payload.age || !payload.email) {
        return NextResponse.json({ result: "Missing required fields", success: false }, { status: 400 })
    }
    return NextResponse.json({ result: payload, success: true }, { status: 200 })
}