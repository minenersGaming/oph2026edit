import { prisma } from "@/lib/prisma";
import type { club,program,organization,gifted } from "@/constant/type";
import { NextRequest, NextResponse } from "next/server";

//GET http://localhost:3000/api/doc/getDocument?type=gifted&key=gifted-thai

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type");
    const key = searchParams.get("key");

    if (!type || !key) {
      return NextResponse.json(
        { ok:false, reason:"Missing type or key", data:null },
        { status: 400 }
      );
    }

    let typeVar: club | program | gifted | organization;
    let document;

    switch (type) {
      case "club":
        document = await prisma.club.findUnique({
          where: { key },
        });
        typeVar = document as club;
        break;
      case "program":
        document = await prisma.program.findUnique({
          where: { key },
        });
        typeVar = document as program;
        break;
      case "gifted":
        document = await prisma.gifted.findUnique({
          where: { key },
        });
        typeVar = document as gifted;
        break;
      case "organization":
        document = await prisma.organization.findUnique({
          where: { key },
        });
        typeVar = document as organization;
        break;
      default:
        return NextResponse.json({ ok:false, reason:"Invilid type", data:null }, { status: 400 });
    }

    if (!document) {
      return NextResponse.json({ ok:false, reason:"Document not found", data:null }, { status: 404 });
    }
    console.log(typeVar);
    return NextResponse.json(
      { ok:true, reason:"found data", data:typeVar },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { ok:false, reason:"Missing type or key", data:null },
      { status: 500 }
    );
  }
}
