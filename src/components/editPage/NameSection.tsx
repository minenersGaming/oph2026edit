import type { Groups, Status } from "@/constant/type";
import MemberIcon from "@/vectors/editPage/member_icon";
import PencilWhite from "@/vectors/editPage/pencil_white";
import { Field, useFormikContext } from "formik";
import type { dataType } from "@/constant/type";
import { useRef, useState } from "react";
import { toast } from "react-toastify";
const maxSizeMB = 5;

const BoxImgRounded =
  " rounded-xl " + " md:rounded-[30px] " + " lg:rounded-[2vw] ";
const BoxImgMargin = " m-[3vw] " + " md:m-[2.7vw] " + " lg:m-[2vw] ";

// edit contact, ig,
//img png/jpg --> ลดขนาด
//format default+small-size+md+lg

const Header_Text = {
  h1:
    " text-white " +
    " text-[3.5vw] " +
    " md:text-[2.7vw] " +
    " lg:text-[2.5vw] ",
  h2:
    " text-white font-medium font-normal leading-normal uppercase" +
    " text-[2.5vw] " +
    " md:text-[1.8vw] " +
    " lg:text-[1.8vw] ",
  h3:
    " text-white font-medium font-normal leading-normal uppercase" +
    " text-[2vw] " +
    " md:text-[1.2vw] " +
    " lg:text-[1.2vw] ",
  p1:
    " text-white shrink-0 font-light  leading-[120%] " +
    " text-[3vw] " +
    " md:text-[1.3vw] " +
    " lg:text-[1.3vw] ",
  MemberIcon: " h-[4vw] w-auto mr-1 " + " md:h-[30px] md:mr-2 ",
  icon:
    " inline-block h-auto  " + " w-[3vw]" + " md:w-[1.8vw] " + " lg:w-[1.5vw] ",
};

const Containter = {
  section:
    " flex items-center justify-center w-full " + " mb-10 " + " md:mb-20 ", //full w like outer div
  //full w like the section
  blueBox:
    " gradient-blue flex items-center w-full shadow-sm " +
    " md:shadow-lg " +
    BoxImgRounded,
  contactBoxClub: Header_Text.p1 + " w-[30vw] ",
  contactBoxOther: Header_Text.p1 + " w-[45vw] ",
  textBox: ` w-full ${BoxImgMargin} flex flex-col  `, //set h = img
};

const Object = {
  img:
    ` w-[30%] ${BoxImgMargin} aspect-square shadow-sm cursor-pointer ` +
    BoxImgRounded,
  whiteLine:
    " bg-white rounded-full " +
    " h-[27vw] w-[4px] " +
    " md:h-[23vw] md:w-[5px] " +
    " lg:h-[17vw] ",
};

type NameDataType = {
  type: Groups;
  status: Status;
  id: string;
  img: string; //add initial value = null
  thaiName: string;
  engName: string;
};

type NameSectionProps = {
  receivedData: NameDataType;
};

const NameSection = ({ receivedData }: NameSectionProps) => {
  if (!receivedData) return null;

  const memberInputRef = useRef<HTMLInputElement>(null);
  const igInputRef = useRef<HTMLInputElement>(null);
  const fbInputRef = useRef<HTMLInputElement>(null);
  const otherInputRef = useRef<HTMLInputElement>(null);
  if (receivedData.type === "clubs") {
    const { values, setFieldValue } = useFormikContext<dataType>();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState(values.logo);
    const handleImgOnclick = () => {
      fileInputRef.current?.click();
    };
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        if (file.size > maxSizeMB * 1024 * 1024) {
          toast.error(`ขนาดไฟล์ภาพต้องไม่เกิน ${maxSizeMB} MB`);
          return;
        }
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreview(reader.result as string); // update preview
          setFieldValue(`logo`, reader.result); // update Formik value
        };
        reader.readAsDataURL(file);
      }
    };
    return (
      <section className={Containter.section}>
        <div className={Containter.blueBox}>
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept="image/*"
            onChange={handleFileChange}
          />
          {preview ? (
            <div className={Object.img + "relative overflow-hidden group"}>
              <img
                className="w-full h-auto aspect-square "
                src={preview}
                onClick={handleImgOnclick}
              ></img>
              <div className="absolute inset-0 bg-gray-600 rounded-md md:rounded-[23px] opacity-0 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none" />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="white"
                className="absolute pointer-events-none top-1/2 left-1/2 w-[6vw] h-[6vw] -translate-x-1/2 -translate-y-1/2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4v16m8-8H4"
                />
              </svg>
            </div>
          ) : (
            <div
              className={
                Object.img +
                " bg-gray-400 relative flex items-center space-y-2 justify-center group"
              }
              onClick={handleImgOnclick}
            >
              <div className="absolute inset-0 bg-gray-600 rounded-md md:rounded-[23px] opacity-0 group-hover:opacity-30  transition-opacity duration-300 pointer-events-none" />

              {/* Centered SVG */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="white"
                className="w-[6vw] h-[6vw] pointer-events-none"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4v16m8-8H4"
                />
              </svg>

              {/* Text below SVG */}
              <p className="pointer-events-none whitespace-nowrap absolute top-[70%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 text-white text-[2vw]  text-center">
                คลิกเพื่ออัปโหลด
              </p>
            </div>
          )}
          <div className={Object.whiteLine} />

          <div className={`${Containter.textBox} flex-1`}>
            <div className="flex flex-col">
              <p className={`${Header_Text.h1} font-bold`}>
                {receivedData.thaiName}
              </p>
              <p className={`font-normal ${Header_Text.h2}`}>
                {receivedData.engName}
              </p>
            </div>
            <div className="flex my-1 md:my-3 items-center">
              <MemberIcon className={Header_Text.MemberIcon} />
              <p className={Header_Text.h3}>
                สมาชิก
                <Field
                  type="text"
                  name="members"
                  placeholder="0"
                  className={
                    Header_Text.h3 +
                    "text-end w-[3vw]  appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance:textfield]"
                  }
                  innerRef={memberInputRef}
                />
                <PencilWhite
                  onClick={() => memberInputRef.current?.focus()}
                  className={Header_Text.icon + " mx-2 "}
                />
                คน
              </p>
            </div>
            <div className="flex flex-col">
              <div className="flex">
                <p className={Header_Text.p1}>IG : </p>
                <Field
                  type="text"
                  name="ig"
                  placeholder="xxxxxxxx"
                  className={Containter.contactBoxClub}
                  innerRef={igInputRef}
                />
                <PencilWhite
                  className={Header_Text.icon}
                  onClick={() => {
                    igInputRef.current?.focus();
                  }}
                />
              </div>
              <div className="flex">
                <p className={Header_Text.p1}>FB : </p>
                <Field
                  type="text"
                  name="fb"
                  placeholder="xxxxxxxx"
                  className={Containter.contactBoxClub}
                  innerRef={fbInputRef}
                />
                <PencilWhite
                  className={Header_Text.icon}
                  onClick={() => {
                    fbInputRef.current?.focus();
                  }}
                />
              </div>
              <div className="flex">
                <p className={Header_Text.p1}>อื่นๆ : </p>
                <Field
                  type="text"
                  name="others"
                  placeholder="xxxxxxxx"
                  className={Containter.contactBoxClub}
                />
                <PencilWhite className={Header_Text.icon} />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  } else
    return (
      <section className={Containter.section}>
        <div className={Containter.blueBox}>
          <div className={`${Containter.textBox} w-full justify-center`}>
            <p className={`font-bold text-center ${Header_Text.h1}`}>
              {receivedData.thaiName}
            </p>
            <div className="flex my-1 md:my-3 justify-center items-center">
              <MemberIcon className={Header_Text.MemberIcon} />
              <p className={Header_Text.h3 + " flex "}>
                สมาชิก
                <Field
                  type="number"
                  name="members"
                  placeholder="0"
                  className={
                    Header_Text.h3 +
                    " w-[3vw]  appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance:textfield] text-end"
                  }
                  innerRef={memberInputRef}
                />
                <PencilWhite
                  className={Header_Text.icon + " mx-2 "}
                  onClick={() => memberInputRef.current?.focus()}
                />
                คน
              </p>
            </div>
            <div className="flex flex-col gap-[1vw]">
              <div className="flex  justify-center">
                <p className={Header_Text.p1 + " mr-4 "}>IG : </p>
                <Field
                  type="text"
                  name="ig"
                  placeholder="XXXXXXXXXXXXX"
                  className={Containter.contactBoxOther}
                  innerRef={igInputRef}
                />
                <PencilWhite
                  className={Header_Text.icon}
                  onClick={() => {
                    igInputRef.current?.focus();
                  }}
                />
              </div>
              <div className="flex justify-center">
                <p className={Header_Text.p1 + " mr-4 "}>FB : </p>
                <Field
                  type="text"
                  name="fb"
                  placeholder="XXXXXXXXXXXXX"
                  className={Containter.contactBoxOther}
                  innerRef={fbInputRef}
                />
                <PencilWhite
                  className={Header_Text.icon}
                  onClick={() => {
                    fbInputRef.current?.focus();
                  }}
                />
              </div>
              <div className="flex justify-center">
                <p className={Header_Text.p1 + " mr-4 "}>อื่นๆ : </p>
                <Field
                  type="text"
                  name="others"
                  placeholder="XXXXXXXXXXXXX"
                  className={Containter.contactBoxOther}
                  innerRef={otherInputRef}
                />
                <PencilWhite
                  className={Header_Text.icon}
                  onClick={() => {
                    otherInputRef.current?.focus();
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
};

export default NameSection;
