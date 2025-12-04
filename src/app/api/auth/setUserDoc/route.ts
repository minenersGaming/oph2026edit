import { prisma } from "@/lib/prisma"
import { NextRequest, NextResponse } from "next/server";

// GET http://localhost:3000/api/auth/setUserDoc?email=...&type=...&key=..
export async function POST(req:NextRequest) {
    try{
        const { searchParams } = new URL(req.url);
        const email = searchParams.get("email")
        const type = searchParams.get("type")
        const rawKey = searchParams.get("key");

        if (!rawKey) {
        return NextResponse.json(
            { error: "Key parameter is required" },
            { status: 400 }
        );
        }

        const key = decodeURIComponent(rawKey);
        
        if(!email || !type || !key){
            return NextResponse.json({ok:false, reason:"missing params"},{status:400});
        }
        const user = await prisma.user.findUnique({
            where:{email},
        })
        
        if(!user) return NextResponse.json({ok:false, reason:"User not found"},{status:404});
        if (user.selectedDocumentId && user.selectedDocumentType) return NextResponse.json({ ok: false, reason: "User already has selected document" }, { status: 400 });
        let doc;
        switch (type) {
            case "programs":
                doc = await prisma.program.findUnique({ where: { key } });
                break;
            case "organizations":
                doc = await prisma.organization.findUnique({ where: { key } });
                break;
            case "clubs":
                doc = await prisma.club.findUnique({ where: { key } });
                break;
            case "gifted":
                doc = await prisma.gifted.findUnique({ where: { key } });
                break;
            default:
                return NextResponse.json({ ok: false, reason: "Document type not found" }, { status: 404 });
            }
        if (!doc) return NextResponse.json({ ok: false, reason: "Document not found" }, { status: 404 });
        if (doc.userEmail) return NextResponse.json({ ok: false, reason: "This organization already assigned to a user" }, { status: 400 });
        switch (type) {
            case "programs":
                await prisma.program.update({ where: { key }, data: { userEmail: email } });
                break;
            case "organizations":
                await prisma.organization.update({ where: { key }, data: { userEmail: email } });
                break;
            case "clubs":
                await prisma.club.update({ where: { key }, data: { userEmail: email } });
                break;
            case "gifted":
                await prisma.gifted.update({ where: { key }, data: { userEmail: email } });
                break;
            }

        await prisma.user.update({
            where: { email },
            data: {
                selectedDocumentId: key,
                selectedDocumentType: type
            }
        });
        return NextResponse.json({ok:true, reason:"User and document updated successfully"},{status:200});
    }
    catch(error){
        console.error(error);
        return NextResponse.json({ ok:false, reason: "Internal Server Error" }, { status: 500 });
    }
}