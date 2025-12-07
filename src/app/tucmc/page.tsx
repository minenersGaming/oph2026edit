"use client";
import MenuIcon from "@/vectors/MenuIcon";
import InspectorList from "@/components/tucmcPage/InspectorList";
import { useRouter } from "next/navigation";
import type {
  Status,
  Groups,
  club,
  organization,
  program,
  gifted,
} from "@/constant/type";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import LoadingPage from "@/components/LoadingPage";
import { signOut } from "@/lib/auth-client";

const statuses: Status[] = ["failed", "pending", "passed"];
const statusDisplay: Record<Status, { text: string; color: string }> = {
  passed: { text: "ผ่านการตรวจสอบ", color: "#19C57C" },
  failed: { text: "ไม่ผ่านการตรวจสอบ", color: "#E80808" },
  pending: { text: "อยู่ระหว่างการตรวจสอบ", color: "#F8B043" },
};

const getStatusList = async (status: Status) => {
  const res = await fetch(`api/tucmc/getStatusList?status=${status}`);
  if (!res.ok) throw new Error("failed to fetch status list");
  const json = await res.json();
  if (!json.ok) throw new Error(json.reason);
  return json.data;
};

const TUCMC = () => {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("failed");
  const [showDropdown, setShowDropdown] = useState(false);

  const { isPending, error, data } = useQuery({
    queryKey: ["statusList", status],
    queryFn: () => getStatusList(status),
    staleTime: 1000 * 60 * 5, //5 min keep old data
  });
  if (isPending) return <LoadingPage top="Loading.." text="กำลังโหลดข้อมูล" />;
  if (error)
    return (
      <LoadingPage
        top="ERROR!"
        text={`เกิดข้อผิดพลาดในการแสดงข้อมูล (${error.message})`}
      />
    );

  const handleLogOut = async () => {
    await signOut();
    router.push("/");
  };

  const display = statusDisplay[status];
  return (
    <div className="flex flex-col w-screen justify-center">
      <div className="flex flex-col  my-10">
        <p className="font-bold text-md md:text-xl text-center transition-all my-1 cursor-pointer">
          ตรวจสอบข้อมูลหน่วยงานบนเว็บไซต์
        </p>
        <div className="flex justify-center w-screen mb-1">
          <p
            onClick={handleLogOut}
            className="text-center text-gray-400 hover:underline transition-all hover:font-bold hover:cursor-pointer"
          >
            Log Out
          </p>
        </div>
      </div>

      <div>
        <div className="flex flex-col items-center w-screen justify-center">
          <div className="flex flex-row justify-between w-[90vw] sm:w-[75vw] ">
            <div className="flex flex-row justify-start items-center w-[90vw] sm:w-[70vw]">
              <div className="mx-2 " style={{ color: display.color }}>
                ⬤
              </div>
              <p className="w-screen">หน่วยงานที่มีสถานะ{display.text}</p>
            </div>

            <div className="relative flex flex-row">
              <MenuIcon
                onClick={() => setShowDropdown(!showDropdown)}
                className="h-8 hover:scale-105 transition-all"
              />
              {showDropdown && (
                <div className="absolute right-0 mt-2 bg-white border rounded shadow-lg z-50 w-50">
                  {statuses.map((s) => (
                    <div
                      key={s}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                      onClick={() => {
                        setStatus(s);
                        setShowDropdown(false);
                      }}
                    >
                      {statusDisplay[s].text}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          {/**Black bar */}
          <div className="bg-black h-0.5 w-[80vw] sm:w-[75vw] m-5"></div>
        </div>
        <div>
          <div className="flex flex-col w-screen justify-center mb-10 ">
            {data.length === 0 ? (
              <p className="w-screen flex justify-center items-center text-gray-500 p-2">
                ไม่มีหน่วยงานที่ตรงตามตัวกรอง
              </p>
            ) : (
              data?.map((item: club | organization | program | gifted) => (
                <InspectorList receivedData={item} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TUCMC;
