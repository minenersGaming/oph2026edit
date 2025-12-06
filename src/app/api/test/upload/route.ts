import { NextRequest, NextResponse } from "next/server";
import fs from "fs"
import path from "path";
import { prisma } from "@/lib/prisma";
/**
 * Model name	Client accessor
    Gifted	prisma.gifted
 */
const uploadGifted = async() => {
    const filePath = path.join(process.cwd(), "src/data/gifted.json"); // ensure your JSON is in data/gifted.json
  const dataArray = JSON.parse(fs.readFileSync(filePath, "utf-8"));// This is an array of gifted objects
    const results = [];

  for (const data of dataArray) {
    const gifted = await prisma.gifted.create({
      data: {
        key: data.key,
        status:"failed",
        tag: data.tag,
        name: data.name,
        thainame: data.thainame,
        members: data.members,
        ig: data.ig,
        fb: data.fb,
        others: data.others,
        admissions: data.admissions,
        courses: data.courses,
        interests: data.interests,
        captureimg1: data.captureimg1,
        descimg1: data.descimg1,
        captureimg2: data.captureimg2,
        descimg2: data.descimg2,
        captureimg3: data.captureimg3,
        descimg3: data.descimg3,
        reviews: data.reviews, // Prisma should store this as JSON
        userEmail: "",
      },
    });
    results.push(gifted);
}
    console.log("Gifted created:", results);
}

const uploadClub = async() => {
  const filePath = path.join(process.cwd(), "src/data/clubs.json"); // ensure your JSON is in data/gifted.json
  const dataArray = JSON.parse(fs.readFileSync(filePath, "utf-8"));// This is an array of gifted objects
  const results = [];

  for (const data of dataArray) {
    const club = await prisma.club.create({
      data: {
        key: data.key,
        status:"failed",
        clubKey: data.clubKey,
        tag: data.tag,
        name: data.name,
        thainame: data.thainame,
        members: data.members,
        ig: data.ig,
        fb: data.fb,
        others: data.others,
        activities: data.activities,
        benefits: data.benefits,
        working: data.working,
        captureimg1: data.captureimg1,
        descimg1: data.descimg1,
        captureimg2: data.captureimg2,
        descimg2: data.descimg2,
        captureimg3: data.captureimg3,
        descimg3: data.descimg3,
        logo: data.logo,
        reviews: data.reviews, // Prisma should store this as JSON
        userEmail: "",
      },
    });
    results.push(club);
}
    console.log("club created:", results);
}

const uploadOrganization = async() => {
    const filePath = path.join(process.cwd(), "src/data/organizations.json"); // ensure your JSON is in data/gifted.json
  const dataArray = JSON.parse(fs.readFileSync(filePath, "utf-8"));// This is an array of gifted objects
    const results = [];
    

  for (const data of dataArray) {
    const Organization = await prisma.organization.create({
      data: {
        key: data.key,
        status:"failed",
        tag: data.tag,
        name: data.name,
        thainame: data.thainame,
        members: data.members,
        ig: data.ig,
        fb: data.fb,
        others: data.others,
        activities: data.activities,
        position: data.position,
        working: data.working,
        captureimg1: data.captureimg1,
        descimg1: data.descimg1,
        captureimg2: data.captureimg2,
        descimg2: data.descimg2,
        captureimg3: data.captureimg3,
        descimg3: data.descimg3,
        reviews: data.reviews, // Prisma should store this as JSON
        userEmail: "",
      },
    });
    results.push(Organization);
}
    console.log("Organization created:", results);
}

const uploadProgram = async() => {
    const filePath = path.join(process.cwd(), "src/data/programs.json"); // ensure your JSON is in data/gifted.json
  const dataArray = JSON.parse(fs.readFileSync(filePath, "utf-8"));// This is an array of gifted objects
    const results = [];

  for (const data of dataArray) {
    const Program = await prisma.program.create({
      data: {
        key: data.key,
        status:"failed",
        tag: data.tag,
        name: data.name,
        thainame: data.thainame,
        members: data.members,
        ig: data.ig,
        fb: data.fb,
        others: data.others,
        admissions: data.admissions,
        courses: data.courses,
        interests: data.interests,
        captureimg1: data.captureimg1,
        descimg1: data.descimg1,
        captureimg2: data.captureimg2,
        descimg2: data.descimg2,
        captureimg3: data.captureimg3,
        descimg3: data.descimg3,
        reviews: data.reviews, // Prisma should store this as JSON
        userEmail: "",
      },
    });
    results.push(Program);
}
    console.log("Program created:", results);
}

export async function POST(req: NextRequest) {
  try {
    await uploadProgram();
    await uploadOrganization();
    await uploadClub();
    await uploadGifted();
    return NextResponse.json({ message: "data uploaded successfully"});
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to upload gifted data" }, { status: 500 });
  }
}