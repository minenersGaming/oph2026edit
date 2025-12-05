"use client";

import EditIcon from "@/vectors/EditIcon";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import LoadingPage from "@/components/LoadingPage";
import type {
  Groups,
  club,
  organization,
  program,
  gifted,
} from "@/constant/type";
import { useParams } from "next/navigation";
import { signOut } from "@/lib/auth-client";

const statusDisplay = {
  passed: { text: "ผ่านการตรวจสอบ", color: "#19C57C" },
  failed: { text: "ไม่ผ่านการตรวจสอบ", color: "#E80808" },
  pending: { text: "อยู่ระหว่างการตรวจสอบ", color: "#F8B043" },
};

const getData = async (
  type: Groups,
  id: string
): Promise<club | organization | program | gifted> => {
  const res = await fetch(`/api/doc/getDocument?type=${type}&key=${id}`);
  console.log([type, id]);

  const json = await res.json();
  if (!json.ok) throw new Error(json.reason);
  return json.data; // <-- return the actual document
};

const Page = () => {
  const router = useRouter();
  const params: { type: Groups; id: string } = useParams() as {
    type: Groups;
    id: string;
  };
  const type = params.type;
  const id = decodeURIComponent((params?.id as string) || "");

  const { isPending, error, data } = useQuery<
    club | organization | program | gifted
  >({
    queryKey: ["getData", type, id],
    queryFn: async () => await getData(type, id),
  });

  if (isPending) return <LoadingPage top="Loading..." text="กำลังโหลดข้อมูล" />;

  if (error)
    return (
      <LoadingPage
        top="ERROR!"
        text={`เกิดข้อผิดพลาดในการแสดงข้อมูล (${error.message})`}
      />
    );

  const handleOnclick = () => {
    const routeMap = {
      clubs: `/edit/club/${id}`,
      programs: `/edit/program/${id}`,
      gifted: `/edit/gifted/${id}`,
      organizations: `/edit/organization/${id}`,
    } as const;

    const route = routeMap[type as keyof typeof routeMap];
    if (route) router.push(route as any);
  };

  const handleLogOut = async () => {
    await signOut();
    router.push("/");
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen space-y-3">
      <p className="">ข้อมูลหน่วยงาน</p>
      <div className="flex flex-col items-center justify-center">
        <p className="text-center bg-clip-text text-transparent font-bold bg-linear-to-r from-[#4A9FEE] via-[#354FB0] to-[#042284] text-3xl lg:text-4xl">
          {data.thainame}
        </p>
        <p className="uppercase text-gray-500 text-xl">{data.name}</p>
        <p className="text-gray-500">สมาชิก {data.members} คน</p>
      </div>
      <div
        onClick={handleOnclick}
        className="gap-2 gradient-blue rounded-full flex flex-row justify-center items-center px-20 py-1 cursor-pointer hover:scale-105 transition-all duration-300"
      >
        <p className="text-white text-xl">แก้ไข</p>
        <EditIcon className="w-3 mx-1" />
      </div>
      <div className="flex items-center text-lg mt-2">
        <p>สถานะ :</p>
        <div
          className="w-3 h-3 rounded-full mx-1"
          style={{ backgroundColor: statusDisplay[data.status].color }}
        ></div>
        <p style={{ color: statusDisplay[data.status].color }}>
          {statusDisplay[data.status].text}
        </p>
      </div>
      <div className="flex flex-col justify-center items-center text-center">
        <p className="text-xl">แก้ไขข้อมูลหน่วยงาน</p>
        <p className="text-gray-500">ข้อมูลจะแสดงผลในหน้าเว็บไซต์</p>
      </div>
      <p onClick={handleLogOut} className="relative text-sm text-neutral-500 before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-0 before:bg-neutral-500 before:transition-all before:duration-300 hover:before:w-full cursor-pointer">Log Out</p>
    </div>
  );
};
export default Page;
