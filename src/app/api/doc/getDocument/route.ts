import { prisma } from "@/lib/prisma";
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

    let document;

    switch (type) {
      case "club":
        document = await prisma.club.findUnique({
          where: { key },
        });
        break;
      case "program":
        document = await prisma.program.findUnique({
          where: { key },
        });
        break;
      case "gifted":
        document = await prisma.gifted.findUnique({
          where: { key },
        });
        break;
      case "organization":
        document = await prisma.organization.findUnique({
          where: { key },
        });
        break;
      default:
        return NextResponse.json({ ok:false, reason:"Invilid type", data:null }, { status: 400 });
    }

    if (!document) {
      return NextResponse.json({ ok:false, reason:"Document not found", data:null }, { status: 404 });
    }
    console.log(document);
    return NextResponse.json(
      { ok:true, reason:"found data", data:document },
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
