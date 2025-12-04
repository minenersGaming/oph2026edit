"use client";
import LightRegister from "@/vectors/LightRegister";
import { useFormik } from "formik";
import ListedOptions from "@/components/registerPage/ListedOptions";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { toast } from "react-toastify";
import { useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import LoadingPage from "@/components/LoadingPage";

interface RegisterFormValues {
  email: string;
  type: string;
  subtype: string;
}

const RegisterPage = () => {
  const { data: session, isPending, error } = useSession();
  const router = useRouter();

  const registerMutation = useMutation({
    mutationFn: async (values: RegisterFormValues) => {
      const params = new URLSearchParams({
        email: values.email,
        type: values.type,
        key: values.subtype,
      });

      const res = await fetch(`/api/auth/setUserDoc?${params.toString()}`, {
        method: "POST",
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.reason || "Error updating user");
      return data;
    },
    onSuccess: (data) => {
      toast.success("ส่งข้อมูลสำเร็จ!");
      router.push(`/account/${formik.values.type}/${formik.values.subtype}`);
    },
    onError: (error: any) => {
      toast.error(error.message || "เกิดข้อผิดพลาด");
    },
  });

  const formik = useFormik<RegisterFormValues>({
    initialValues: {
      email: "",
      type: "",
      subtype: "", //start val
    },
    validate: (values) => {
      const errors: Partial<RegisterFormValues> = {};
      if (!values.email || values.email.trim() === "")
        errors.email = "กรุณากรอกอีเมล";
      if (!values.type || values.type === "") errors.type = "กรุณาเลือกประเภท";
      if (!values.subtype || values.subtype === "")
        errors.subtype = "กรุณาเลือกรายละเอียด";
      console.log(errors);
      return errors;
    },
    onSubmit: async (values) => {
      registerMutation.mutate(values);
    },
  });

  // Update email when session is loaded
  useEffect(() => {
    if (session?.user?.email) {
      formik.setFieldValue("email", session.user.email);
    }
  }, [session]);

  if (isPending) return <LoadingPage top="Loading..." text="กำลังโหลดข้อมูล" />;
  if (error)
    return (
      <LoadingPage
        top="ERROR!"
        text={`เกิดข้อผิดพลาดในการแสดงข้อมูล (${error.message})`}
      />
    );
  if (!session)
    return (
      <LoadingPage
        top="ERROR!"
        text={`เกิดข้อผิดพลาดในการlogin โปรดloginใหม่อีกครั้ง`}
      />
    );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Check for errors and show toasts
    if (!formik.values.email || formik.values.email.trim() === "")
      toast.error("กรุณากรอกอีเมล");
    if (!formik.values.type || formik.values.type === "")
      toast.error("กรุณาเลือกประเภท");
    if (!formik.values.subtype || formik.values.subtype === "")
      toast.error("กรุณาเลือกรายละเอียด");

    formik.handleSubmit();
  };

  const typeOptions = [
    { value: "programs", label: "สายการเรียน" },
    { value: "clubs", label: "ชมรม" },
    { value: "gifted", label: "โครงการพัฒนาความสามารถพิเศษ" },
    { value: "organizations", label: "องค์กรนักเรียน" },
  ];

  return (
    <div className="w-screen h-screen register-gradient-blue relative overflow-visible">
      <LightRegister className="absolute z-1 block h-full w-auto" />
      <div className="absolute flex justify-center items-center w-full h-full">
        <div className="absolute z-2 w-[80%] -translate-y-[5vh] rounded-md bg-white  max-w-[800px]">
          <div className="w-full flex justify-center pt-6 pb-3">
            <p className="w-[476px] text-black text-center font-inter text-3xl font-semibold leading-normal ">
              กรอกข้อมูล
            </p>
          </div>
          <div>
            <form onSubmit={handleSubmit}>
              <div className="relative w-full">
                <p className="border-2 border-gray-300 rounded px-3 pt-2 pb-2 w-[90%] block relative left-1/2 -translate-x-1/2 cursor-not-allowed">
                  {formik.values.email}
                </p>
                <label className="absolute top-0 -translate-y-1/2 left-[10%] text-gray-400 text-sm bg-white p-1">
                  Email
                </label>
              </div>
              <div className="py-2 px-[10%]">
                <p className="mb-2">ประเภท</p>
                <div className="flex flex-col gap-2 mb-4">
                  {typeOptions.map((option) => (
                    <label key={option.value}>
                      <input
                        type="radio"
                        name="type"
                        value={option.value}
                        checked={formik.values.type === option.value}
                        onChange={formik.handleChange}
                        className="mr-2"
                      />
                      {option.label}
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex justify-center">
                {formik.values.type === "" && (
                  <div className="flex flex-col gap-2 mb-4 w-[60%]">
                    <select
                      name="subtype"
                      className="border-gray-300 border rounded p-2 text-gray-700"
                    >
                      <option value="" disabled selected hidden>
                        โปรดเลือกประเภทก่อน
                      </option>
                    </select>
                  </div>
                )}
                {formik.values.type === "programs" && (
                  <div className="flex flex-col gap-2 mb-4 w-[60%]">
                    <select
                      name="subtype"
                      value={formik.values.subtype}
                      onChange={formik.handleChange}
                      className="border-gray-300 border rounded p-2 overflow-scroll text-gray-700"
                    >
                      <option value="" disabled selected hidden>
                        สายการเรียน
                      </option>
                      <ListedOptions Category="Programs" />
                    </select>
                  </div>
                )}
                {formik.values.type === "clubs" && (
                  <div className="flex flex-col gap-2 mb-4 w-[60%]">
                    <select
                      name="subtype"
                      value={formik.values.subtype}
                      onChange={formik.handleChange}
                      className="border-gray-300 border rounded p-2 overflow-scroll text-gray-700"
                    >
                      <option value="" disabled selected hidden>
                        ชมรม
                      </option>
                      <ListedOptions Category="Clubs" />
                      {/* add ชมรมและ รหัสชมรมเพิ้ม */}
                    </select>
                  </div>
                )}
                {formik.values.type === "gifted" && (
                  <div className="flex flex-col gap-2 mb-4 w-[60%]">
                    <select
                      name="subtype"
                      value={formik.values.subtype}
                      onChange={formik.handleChange}
                      className="border-gray-300 border rounded p-2 overflow-scroll text-gray-700"
                    >
                      <option value="" disabled selected hidden>
                        โครงการความสามารถพิเศษ
                      </option>
                      <ListedOptions Category="Gifted" />
                      {/* แก้ไขคำนำหน้า */}
                    </select>
                  </div>
                )}
                {formik.values.type === "organizations" && (
                  <div className="flex flex-col gap-2 mb-4 w-[60%]">
                    <select
                      name="subtype"
                      value={formik.values.subtype}
                      onChange={formik.handleChange}
                      className="border-gray-300 border rounded p-2 overflow-scroll text-gray-700"
                    >
                      <option value="" disabled selected hidden>
                        องค์กรนักเรียน
                      </option>
                      <ListedOptions Category="Organizations" />
                      {/* แก้ไขชื่อองค์กร */}
                    </select>
                  </div>
                )}
              </div>

              <div className="w-full flex justify-center">
                <button
                  type="submit"
                  className=" hover:scale-105 transition-all border border-[#4565DB] text-[#4565DB] bg-transparent  hover:bg-[#4565DB] hover:text-white text-lg font-semibold rounded-[7px] mt-3 mb-7 py-1 px-6 uppercase"
                >
                  submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
export default RegisterPage;
