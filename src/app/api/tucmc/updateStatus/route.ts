import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import type { Status } from "@/constant/type";

const allowedStatus = ["passed" , "failed" , "pending"] as const;
//POST http://localhost:3000/api/tucmc/updateStatus?status=failed&type=tag&key=key

export async function POST(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);//im too lazy to check status tyep
    const status = searchParams.get("status");
    const type = searchParams.get("type");
    const rawKey = searchParams.get("key");

    if (!rawKey) {
      return NextResponse.json(
        { error: "Key parameter is required" },
        { status: 400 }
      );
    }

    const key = decodeURIComponent(rawKey);

    if (!status || !type || !key) {
      return NextResponse.json(
        { ok:false, reason:"Missing type or key or status "},
        { status: 400 }
      );
    }
    
    if (!allowedStatus.includes(status as any)) {
      return NextResponse.json(
        { ok: false, reason: "Invalid status. Must be accept, pending, failed." },
        { status: 400 }
      );
    }
    let updated;
    switch (type) {
      case "gifted":
        updated = await prisma.gifted.update({
          where: { key },
          data: { status },
        });
        break;

      case "clubs":
        updated = await prisma.club.update({
          where: { key },
          data: { status },
        });
        break;

      case "organizations":
        updated = await prisma.organization.update({
          where: { key },
          data: { status },
        });
        break;

      case "programs":
        updated = await prisma.program.update({
          where: { key },
          data: { status },
        });
        break;

      default:
        return NextResponse.json(
          { ok: false, reason: "Invalid type (gifted | clubs | organizations | programs)" },
          { status: 400 }
        );
    }

     return NextResponse.json(
        { ok:true, reason:"finish! Update Status" },
        { status: 200 }
      );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { ok:false, reason:"server error" },
      { status: 500 }
    );
  }
}
