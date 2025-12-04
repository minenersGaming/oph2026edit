"use client";
import { signIn, useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import GoogleIcon from "@/vectors/landingPage/GoogleIcon";
import { useQuery } from "@tanstack/react-query";
import type { UserType } from "@/constant/type";
import LoadingPage from "@/components/LoadingPage";
import { useEffect } from "react";
import Topline from "@/vectors/landingPage/Topline";
import Windows from "@/vectors/landingPage/Windows";
import LightBeams from "@/vectors/landingPage/LightBeams";
import StarL from "@/vectors/landingPage/StarL";
import StarR from "@/vectors/landingPage/StarR";
import StarLLg from "@/vectors/landingPage/StarLLg";
import StarRLg from "@/vectors/landingPage/StarRLg";
import MobileBrick from "@/vectors/landingPage/MobileBrick";
import ToplineLg from "@/vectors/landingPage/ToplineLg";
import LgBrick from "@/vectors/landingPage/LgBrick";
import Pillar from "@/vectors/landingPage/Pillar";

const fetchUser = async (email: string) => {
  const res = await fetch(
    `http://localhost:3000/api/auth/getUser?email=${email}`
  );
  const result = await res.json();
  if (!result.ok) {
    console.log(result.reason);
    throw new Error(result.reason || "Update failed");
  }
  return result.user;
};

export default function Home() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  const {
    data: user,
    isLoading,
    isError,
  } = useQuery<UserType, Error>({
    queryKey: ["getUser", session?.user.email],
    queryFn: () => fetchUser(session!.user.email),
    enabled: !!session, // only fetch if session exists
  });

  useEffect(() => {
    if (user) {
      if (user.selectedDocumentId && user.selectedDocumentType) {
        router.push(
          `/account/${user.selectedDocumentType}/${user.selectedDocumentId}`
        );
      } else {
        router.push("/register");
      }
    } else if (isError) {
      router.push("/register"); // fallback
    }
  }, [user, isError, router]);

  if (isPending || isLoading)
    return (
      <LoadingPage
        top="Loading.."
        text="กำลังโหลดข้อมูลuser"
        from="#042284"
        to="#354FB0"
      />
    );

  const handleLogin = async () => {
    await signIn.social({
      provider: "google",
      callbackURL: "/register",
    });
  };

  return (
    <section className="h-screen bg-linear-to-bl from-[#467BCA] via-[#354FB0] via-41% to-[#042284] relative overflow-clip">
      {/*TopLine md*/}
      <div className="absolute w-full h-auto flex justify-center pt-0 lg:hidden z-5">
        <Topline className="w-[80vw] h-auto block" />
      </div>
      {/*TopLine lg*/}
      <div className="hidden lg:block absolute w-full h-auto -top-5 -right-3/5 z-5">
        <ToplineLg className="h-[50vh] block" />
      </div>
      {/**pillar */}
      <div className="hidden lg:block absolute h-full right-0 top-0 z-25">
        <Pillar className="h-screen block" />
      </div>
      {/*mobile brick*/}
      <div className="absolute flex items-center justify-center w-screen h-screen left-0 z-0 lg:hidden">
        <MobileBrick className="w-[95vw] " />
      </div>
      {/** Lg Brick */}
      <div className="absolute h-full w-full p-5 -top-10 justify-center z-0 hidden lg:flex">
        <LgBrick className="w-[90vw]" />
      </div>
      {/*star md*/}
      <div className="absolute ml-3 h-screen justify-start flex z-40 lg:hidden">
        <StarL className="w-1/2" />
        <StarR className="w-1/2" />
      </div>
      {/*star lg*/}
      <div className="absolute h-screen hidden lg:block z-40">
        <StarLLg className="absolute h-[75vh] -right-47 top-30" />
        <StarRLg className="absolute -right-[47vw] h-[65vh] top-30" />
      </div>
      {/*light beam */}
      <div className="absolute top-0 right-0 z-20">
        <LightBeams className="h-screen" />
      </div>
      {/* window md */}
      <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-end h-full lg:w-[80vw] space-y-16 z-30 relative">
        <div className="-mt-10 lg:absolute lg:right-1/2 -bottom-40">
          <Windows className="h-[40vh] lg:h-[105vh] " />
        </div>
        <div className="h-40 flex flex-col items-center justify-center space-y-2 w-[250px] lg:w-[300px]">
          <h1 className=" bg-clip-text text-transparent font-bold bg-linear-to-r from-[#FAD1CF] to-[#F4F2C4] to-66% text-5xl lg:text-7xl">
            REGISTER
          </h1>
          <div className="flex justify-between items-center w-[90%] lg:w-full">
            <div className="bg-[#F9D4CE] h-[0.15rem] rounded-full w-[70%] m-2"></div>
            <p className="bg-clip-text text-transparent font-bold bg-linear-to-r from-[#FAD1CF] to-[#F4F2C4] text-xl lg:text-3xl text-nowrap">
              ลงทะเบียน
            </p>
          </div>
          <button
            onClick={handleLogin}
            className="mt-2 bg-linear-to-r from-[#FAD1CF] from-[1.12%] to-[#F4F2C4] to-[66.02%] cursor-pointer hover:scale-105 transition-all py-3 px-4 lg:px-11 lg:py-5 rounded-full flex justify-evenly items-center"
          >
            <GoogleIcon className="h-5 lg:h-7 mr-2" />
            <p className="font-bold text-[#193596] font-[Noto_Sans_Thai] text-nowrap lg:text-xl">
              Sign In With Google
            </p>
          </button>
          <div className="flex items-center justify-center mt-2">
            <p
              translate="no"
              className="text-[#F4F2C4] text-4xl font-semibold text-shadow-black "
            >
              กช.
            </p>
            <div className="mx-3 h-6 w-0.5 bg-[#F4F2C4] sm:h-8"></div>
            <div className="flex flex-col text-[#F4F2C4] text-xs">
              <p>งานกิจกรรมพัฒนาผู้เรียน</p>
              <p>โรงเรียนเตรียมอุดมศึกษา</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col-reverse absolute bottom-0 z-10">
        <div className="bg-[#0B1956] w-screen h-[8vh]"></div>
        <div className="bg-[#0B1956] w-screen h-[3vh] mb-3"></div>
      </div>
      <div></div>
    </section>
  );
}
