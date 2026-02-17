import { NextResponse } from "next/server";
import { users } from "@/util/db";

export async function GET(request, content) {
  const params = await content.params;

  const userData = users.filter((item) => item.id == params.id);

  return NextResponse.json(
    userData.length == 0
      ? { result: "No data found", success: false }
      : { result: userData[0], success: true },
    { status: 200 },
  );
}

export async function PUT(request,content ) {
  const UserData = await content.params;
  const payload = await request.json();

  console.log("User ID:", UserData.id);
  const Id = UserData.id;

  if (!Id || !payload.name || !payload.age || !payload.email) {
    return NextResponse.json(
      { result: "Data is not valid", success: false },
      { status: 400 },
    );
  }

  const userIndex = users.findIndex((u) => u.id == Id);

  if (userIndex === -1) {
    return NextResponse.json(
      { result: "User not found", success: false },
      { status: 404 },
    );
  }

  users[userIndex] = {
    id: Id,
    ...payload,
  };

  return NextResponse.json(
    {
      result: "User updated successfully",
      success: true,
      data: users[userIndex],
    },
    { status: 200 },
  );
}

 
export async function DELETE(request,{ params }){
   const id = params;
   console.log(id)
    if (!id) {
    return NextResponse.json(
      { result: "User ID is required", success: false },
      { status: 400 }
    );
  }

  const index = users.findIndex((u) => u.id == id);

  if (index === -1) {
    return NextResponse.json(
      { result: "User not found", success: false },
      { status: 404 }
    );
  }
 
  const deletedUser = users.splice(index, 1);

  return NextResponse.json(
    {
      result: "User deleted successfully",
      success: true,
      data: deletedUser[0],
    },
    { status: 200 })
}