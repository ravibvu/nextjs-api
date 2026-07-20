import { user } from "@/util/db";
import { NextResponse } from "next/server";

// export async function GET(request) {
//     return NextResponse.json({ message: "Hello Next.js..!!", status: 201 });
// }

export async function GET(request, content) {
    const { userId } = await content.params;
    const data = user.filter((item) => item.id == userId);
    return NextResponse.json(data.length > 0 ? { data, status: 200 } : { data: "No Result Found", status: 404 })
}

export async function PUT(request, content) {
    const { userId } = await content.params;
    const payload = await request.json();
    if (!userId || !payload.name || !payload.age || !payload.email) {
        return NextResponse.json({ result: "Missing required fields", success: false }, { status: 400 });
    }
    return NextResponse.json({ result: payload, success: true }, { status: 200 });
}

export async function DELETE(request, content) {
    const { userId } = await content.params;
    if (userId) {
        return NextResponse.json({ result: 'User deleted successfilly', success: true }, { status: 200 })
    } else {
        return NextResponse.json({ result: 'User is not a valid', success: false }, { status: 400 })
    }

}