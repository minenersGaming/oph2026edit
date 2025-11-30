//Frontend (React + Formik) → Backend API (Node/Express/Next.js) → Prisma Client → MongoDB
"use client";

import { useParams } from "next/navigation";
import type { organization } from "@/constant/type";
import { useQuery } from "@tanstack/react-query";
import GetPage from "../../getPage";

const fetchDocument = async (type: string, key: string) => {
  const res = await fetch(`/api/doc/getDocument?type=${type}&key=${key}`);
  if (!res.ok) {
    throw new Error("Failed to fetch document");
  }
  const json = await res.json();
  return json.data as organization;
};

export default function GiftedEdit() {
  const params = useParams();
  const id = params?.id;

  const { data, isLoading, error } = useQuery({
    queryKey: ["document", "organizations", id],
    queryFn: () => fetchDocument("organizations", id as string),
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error fetching data</div>;
  return <>{data && <GetPage receivedData={data} />}</>;
}
