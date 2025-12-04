import { prisma } from "@/lib/prisma";
import type { club,program,organization,gifted } from "@/constant/type";
import { NextRequest, NextResponse } from "next/server";

//GET http://localhost:3000/api/doc/getDocument?type=gifted&key=gifted-thai

export async function GET(req: NextRequest) {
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
        { ok:false, reason:"Missing type or key", data:null },
        { status: 400 }
      );
    }

    let document:any;
    let sendData:club|program|organization|gifted;

    switch (type) {
      case "clubs":
        document = await prisma.club.findUnique({
          where: { key },
        });
        break;
      case "programs":
        document = await prisma.program.findUnique({
          where: { key },
        });
        break;
      case "gifted":
        document = await prisma.gifted.findUnique({
          where: { key },
        });
        break;
      case "organizations":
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

    switch (type) {
      case "clubs":
        sendData = {
          key: document.key,
          tag: document.tag,
          status: document.status,
          clubKey: document.clubKey,
          name: document.name,
          thainame: document.thainame,
          members: document.members,
          ig: document.ig,
          fb: document.fb,
          others: document.others,
          activities: document.activities,
          benefits: document.benefits,
          working: document.working,
          captureimg1: document.captureimg1,
          descimg1: document.descimg1,
          captureimg2: document.captureimg2,
          descimg2: document.descimg2,
          captureimg3: document.captureimg3,
          descimg3: document.descimg3,
          logo: document.logo,
          reviews: document.reviews,
          userEmail: document.userEmail,
        }
        break;
      case "programs":
        sendData = {
          key: document.key,
          tag: document.tag,
          status: document.status,
          clubKey: document.clubKey,
          name: document.name,
          thainame: document.thainame,
          members: document.members,
          ig: document.ig,
          fb: document.fb,
          others: document.others,
          admissions: document.admissions,
          courses: document.courses,
          interests: document.interests,
          captureimg1: document.captureimg1,
          descimg1: document.descimg1,
          captureimg2: document.captureimg2,
          descimg2: document.descimg2,
          captureimg3: document.captureimg3,
          descimg3: document.descimg3,
          logo: document.logo,
          reviews: document.reviews,
          userEmail: document.userEmail,
        }
        break;
      case "gifted":
        sendData = {
          key: document.key,
          tag: document.tag,
          status: document.status,
          clubKey: document.clubKey,
          name: document.name,
          thainame: document.thainame,
          members: document.members,
          ig: document.ig,
          fb: document.fb,
          others: document.others,
          admissions: document.admissions,
          courses: document.courses,
          interests: document.interests,
          captureimg1: document.captureimg1,
          descimg1: document.descimg1,
          captureimg2: document.captureimg2,
          descimg2: document.descimg2,
          captureimg3: document.captureimg3,
          descimg3: document.descimg3,
          logo: document.logo,
          reviews: document.reviews,
          userEmail: document.userEmail,
        }
        break;
      case "organizations":
        sendData = {
          key: document.key,
          tag: document.tag,
          status: document.status,
          clubKey: document.clubKey,
          name: document.name,
          thainame: document.thainame,
          members: document.members,
          ig: document.ig,
          fb: document.fb,
          others: document.others,
          activities: document.activities,
          position: document.position,
          working: document.working,
          captureimg1: document.captureimg1,
          descimg1: document.descimg1,
          captureimg2: document.captureimg2,
          descimg2: document.descimg2,
          captureimg3: document.captureimg3,
          descimg3: document.descimg3,
          logo: document.logo,
          reviews: document.reviews,
          userEmail: document.userEmail,
        }
        break;
      default:
        return NextResponse.json({ ok:false, reason:"Invilid type", data:null }, { status: 400 });
    }
    return NextResponse.json({ ok: true, reason: "Get data", data: sendData });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { ok:false, reason:"Missing type or key", data:null },
      { status: 500 }
    );
  }
}
