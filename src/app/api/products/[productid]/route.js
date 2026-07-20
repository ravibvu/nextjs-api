import { connectionStr } from "@/lib/db";
import { Product } from "@/lib/model/product";
import mongoose from "mongoose";
import { NextResponse } from "next/server"

export const PUT = async (request, content) => {
    const { productid } = await content.params;
    const filter = { _id: productid }
    const payload = await request.json();
    await mongoose.connect(connectionStr);
    const result = await Product.findOneAndUpdate(filter, payload,)
    return NextResponse.json({ result, success: true })
}

export const GET = async (request, content) => {
    const { productid } = await content.params;
    const filter = { _id: productid }
    await mongoose.connect(connectionStr);
    const result = await Product.findById(filter)
    return NextResponse.json({ result, success: true })
}

export const DELETE = async (request, content) => {
    const { productid } = await content.params;
    const filter = { _id: productid }
    // const payload = await request.json();
    await mongoose.connect(connectionStr);
    const result = await Product.deleteOne(filter)
    return NextResponse.json({ result, success: true })
}