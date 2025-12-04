import { prisma } from "@/lib/prisma"
import { NextRequest, NextResponse } from "next/server";
import type { UserType } from "@/constant/type";

// GET http://localhost:3000/api/auth/getUser?email=beta010js@gmail.com

export async function GET(req:NextRequest) {
    try{
        const { searchParams } = new URL(req.url);
        const email = searchParams.get("email")
        
        if(!email){
            return NextResponse.json({ok:false, reason:"Email is required",user:null },{status:400});
        }
        const user = await prisma.user.findUnique({
            where:{email},
        })
        if(!user) return NextResponse.json({ok:false, reason:"User not found", user:null},{status:404});
        const userData:UserType = {
            id: user.id,
            email: user.email,
            selectedDocumentId: user.selectedDocumentId,
            selectedDocumentType: user.selectedDocumentType,
        } 
        console.log(userData);
        return NextResponse.json({ok:true, reason:"find user", user:userData});
    }
    catch(error){
        console.error(error);
        return NextResponse.json({ ok:false, reason: "Internal Server Error", user:null }, { status: 500 });
    }
}