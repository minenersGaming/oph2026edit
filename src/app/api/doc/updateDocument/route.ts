import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(
  req: NextRequest,
  { params }: { params: { type: string; key: string } }
) {
  const { type, key } = params;

  try {
    const data = await req.json(); // JSON body with fields to update
    let updated;

    switch (type) {
      case "gifted":
        updated = await prisma.gifted.updateMany({
          where: { key },
          data,
        });
        break;

      case "club":
        updated = await prisma.club.updateMany({
          where: { key },
          data,
        });
        break;

      case "organization":
        updated = await prisma.organization.updateMany({
          where: { key },
          data,
        });
        break;

      case "program":
        updated = await prisma.program.updateMany({
          where: { key },
          data,
        });
        break;

      default:
        return NextResponse.json(
          { ok:false, reason: "Invalid type provided" },
          { status: 400 }
        );
    }

    if (updated.count === 0) {
      return NextResponse.json(
        { ok:false, reason: "No document found with this key" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { ok:true, reason: `Document updated successfully update count: ${updated.count}`},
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
