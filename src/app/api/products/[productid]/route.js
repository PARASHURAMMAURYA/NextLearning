import { connectionStr } from "@/lib/db";
import { Product } from "@/lib/model/product";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

export async function PUT(request, cont) {
  const data = await cont.params;
  const productId = data.productid;
  const filter = { _id: productId };
  const payload = await request.json();
  await mongoose.connect(connectionStr);
  const result = await Product.findOneAndUpdate(filter, payload);
  return NextResponse.json({ result: result, success: true });
}

export async function GET(request, cont) {
  try {
    const data = await cont.params;
    const productid = data.productid;

    const result = await Product.findById(productid);

    if (!result) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 },
      );
    }

    return NextResponse.json({ result });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

export async function DELETE(request, connect) {
  try {
    const data = await connect.params;
    const dataId = data.productid;
    const filter = { _id: dataId };
    await mongoose.connect(connectionStr);
    const result = await Product.deleteOne(filter);

    if (!result) {
      return NextResponse.json(
        { message: "Product not deleted" },
        { status: 404 },
      );
    }

    return NextResponse.json({ result ,success:true },{status:200});
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
