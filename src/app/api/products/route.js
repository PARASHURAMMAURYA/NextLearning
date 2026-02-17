import { connectionStr } from "@/lib/db";
import { Product } from "@/lib/model/product";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function GET() {
  let data = [];
  try {
    await mongoose.connect(connectionStr);
    data = await Product.find();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
  return NextResponse.json({ result: data });
}

export async function POST(req) {
  try {
    const payload = await req.json();
    await mongoose.connect(connectionStr);
    const product = new Product(payload);
    const result = await product.save();
    return NextResponse.json({ result, success: true });
  } catch (error) {
    console.log(error);
  }
}
