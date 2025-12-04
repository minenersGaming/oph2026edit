import type { Status } from "@/constant/type";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

//PUT http://localhost:3000/api/doc/updateDocument?type=organizations&key=TUCMC
export async function PUT(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type");
    const rawKey = searchParams.get("key");

    if (!rawKey) {
      return NextResponse.json(
        { error: "Key parameter is required" },
        { status: 400 }
      );
    }

    const key = decodeURIComponent(rawKey);

    if (!type || !key) {
      return NextResponse.json(
        { ok:false, reason:"Missing type or key"},
        { status: 400 }
      );
    }
    const data = await req.json(); // JSON body with fields to update
    data.status = "pending" as Status;
    let updated;

    switch (type) {
      case "gifted":
        updated = await prisma.gifted.update({
          where: {  key: key },
          data,
        });
        break;

      case "clubs":
        updated = await prisma.club.update({
          where: {  key: key },
          data,
        });
        break;

      case "organizations":
        updated = await prisma.organization.update({
          where: {  key: key },
          data,
        });
        break;

      case "programs":
        updated = await prisma.program.update({
          where: {  key: key },
          data,
        });
        break;

      default:
        return NextResponse.json(
          { ok:false, reason: "Invalid type provided" },
          { status: 400 }
        );
    }

    if (!updated) {
      return NextResponse.json(
        { ok:false, reason: "No document found with this key" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { ok:true, reason: `Document updated successfully update`},
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { ok:false, reason: error },
      { status: 500 }
    );
  }
}
