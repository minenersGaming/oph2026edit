//Frontend (React + Formik) → Backend API (Node/Express/Next.js) → Prisma Client → MongoDB
"use client";

import { useParams } from "next/navigation";
import type { club } from "@/constant/type";
import { useQuery } from "@tanstack/react-query";
import GetPage from "../../getPage";
import LoadingPage from "@/components/LoadingPage";

const fetchDocument = async (type: string, key: string) => {
  const res = await fetch(`/api/doc/getDocument?type=${type}&key=${key}`);
  if (!res.ok) {
    throw new Error("Failed to fetch document");
  }
  console.log("getData", type, key);
  const json = await res.json();
  return json.data as club;
};

export default function GiftedEdit() {
  const params = useParams();
  const id = decodeURIComponent((params?.id as string) || "");

  const { data, isLoading, error } = useQuery({
    queryKey: ["getData", "clubs", id],
    queryFn: () => fetchDocument("clubs", id as string),
  });

  if (isLoading)
    return (
      <LoadingPage
        top="Loading.."
        text="กำลังโหลดข้อมูล"
        from="#042284"
        to="#354FB0"
      />
    );
  if (error)
    return (
      <LoadingPage
        top="ERROR!"
        text={`เกิดข้อผิดพลาดในการแสดงข้อมูล (${error.message})`}
        from="#042284"
        to="#042284"
      />
    );
  return <>{data && <GetPage receivedData={data} />}</>;
}
