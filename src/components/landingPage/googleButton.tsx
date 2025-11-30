"use client";
import { signIn, useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import GoogleIcon from "@/vectors/landingPage/GoogleIcon";
import { toast } from "react-toastify";

export default function GoogleButton() {
  const { data: session, isPending } = useSession();
  const router = useRouter();

  const handleLogin = async () => {
    await signIn.social({
      provider: "google",
      callbackURL: "/register",
    });
    toast.success("Logged in successfully!");
  };

  const navigates = () => {
    router.push("/register");
    toast.success("Logged in successfully!");
  };
  if (isPending) return <p>Loading...</p>;

  if (!session)
    return (
      <>
        <button
          onClick={handleLogin}
          className="mt-2 bg-linear-to-r from-[#FAD1CF] from-[1.12%] to-[#F4F2C4] to-[66.02%] cursor-pointer hover:scale-105 transition-all py-3 px-4 lg:px-11 lg:py-5 rounded-full flex justify-evenly items-center"
        >
          <GoogleIcon className="h-5 lg:h-7 mr-2" />
          <p className="font-bold text-[#193596] font-[Noto_Sans_Thai] text-nowrap lg:text-xl">
            Sign In With Google
          </p>
        </button>
      </>
    );

  return (
    <>
      <h1 className="font-bold text-[#FFFFFF] font-[Noto_Sans_Thai] text-nowrap lg:text-xl">
        Welcome, {session.user.email}
      </h1>

      <button
        onClick={navigates}
        className="mt-2 bg-linear-to-r from-[#FAD1CF] from-[1.12%] to-[#F4F2C4] to-[66.02%] cursor-pointer hover:scale-105 transition-all py-3 px-4 lg:px-11 lg:py-5 rounded-full flex justify-evenly items-center"
      >
        <GoogleIcon className="h-5 lg:h-7 mr-2" />
        <p className="font-bold text-[#193596] font-[Noto_Sans_Thai] text-nowrap lg:text-xl">
          Enter Account
        </p>
      </button>
    </>
  );
}
/**
import GoogleIcon from "@/vectors/GoogleIcon";
const SignIn = () => {
  return (
    <>
      <form
        action={async () => {
          "use server";
          await signIn("google", { callbackUrl: "http://localhost:3000/register" });
        }}
      >
        <button className="mt-2 bg-linear-to-r from-[#FAD1CF] from-[1.12%] to-[#F4F2C4] to-[66.02%] cursor-pointer hover:scale-105 transition-all py-3 px-4 lg:px-11 lg:py-5 rounded-full flex justify-evenly items-center">
          <GoogleIcon className="h-5 lg:h-7 mr-2" />
          <p className="font-bold text-[#193596] font-[Noto_Sans_Thai] text-nowrap lg:text-xl">
            Sign In With Google
          </p>
        </button>
      </form>
    </>
  );
};

export default SignIn;
**/
