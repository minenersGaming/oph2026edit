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
        prisma.club.findMany({where: { status }}),
        prisma.program.findMany({where: { status }}),
        prisma.gifted.findMany({where: { status }}),
        prisma.organization.findMany({where: { status }}),
    ]);

    const results = [
      ...clubs.map(item => ({ ...item, type: "clubs" })),
      ...programs.map(item => ({ ...item, type: "programs" })),
      ...gifted.map(item => ({ ...item, type: "gifted" })),
      ...organizations.map(item => ({ ...item, type: "organizations" })),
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
