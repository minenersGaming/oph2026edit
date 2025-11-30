import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

//GET http://localhost:3000/api/tucmc/getStatusList?status=failed

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);//im too lazy to check status tyep
    const status = searchParams.get("status");

    if (!status) {
      return NextResponse.json(
        { ok:false, reason:"Missing type or key", data:null },
        { status: 400 }
      );
    }
    const [clubs, programs, gifted, organizations] = await Promise.all([
        prisma.club.findMany({
            where: { status },
            select: { thainame: true, key:true }
        }),
        prisma.program.findMany({
            where: { status },
            select: { thainame: true, key:true }
        }),
        prisma.gifted.findMany({
            where: { status },
            select: { thainame: true, key:true }
        }),
        prisma.organization.findMany({
            where: { status },
            select: { thainame: true, key:true }
        }),
    ]);

    const results = [
        ...clubs.map(item => ({ thainame: item.thainame, key: item.key, type: "clubs" })),
        ...programs.map(item => ({ thainame: item.thainame, key: item.key, type: "programs" })),
        ...gifted.map(item => ({ thainame: item.thainame, key: item.key, type: "gifted" })),
        ...organizations.map(item => ({ thainame: item.thainame, key: item.key, type: "organizations" })),
    ];
     return NextResponse.json(
        { ok:true, reason:"finish!", data:results },
        { status: 200 }
      );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { ok:false, reason:"server error", data:null },
      { status: 500 }
    );
  }
}
