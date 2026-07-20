import { connectionStr } from "@/lib/db";
import { Product } from "@/lib/model/product";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

// export async function GET(request) {
//     let data = [];
//     try {
//         await mongoose.connect(connectionStr);
//         data = await Product.find();
//     } catch (err) {
//         console.log(err);
//     }
//     return NextResponse.json({ result: data, success: true }, { status: 200 });
// }

export async function GET(request) {
    let data = [];
    try {
        await mongoose.connect(connectionStr);
        data = await Product.find();
    } catch (err) {
        console.log(err);
    }
    return NextResponse.json({ result: data, success: true }, { status: 200 });
}

export async function POST(request) {
    const payload = await request.json()
    await mongoose.connect(connectionStr);
    // let product = new Product({
    //     name: "iPhpne 17",
    //     price: "115000",
    //     color: "Red",
    //     company: "Apple",
    //     category: "Mobile"
    // });
    let product = new Product(payload)
    const result = await product.save()
    return NextResponse.json({ result, success: true })
}