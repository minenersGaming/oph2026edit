import type { Groups, Status } from "@/constant/type";
import MemberIcon from "@/vectors/club_edit/member_icon";
import PencilWhite from "@/vectors/club_edit/pencil_white";
import { Field, useFormikContext } from "formik";
import { limit } from "@/constant/limit";
import { useRef, useState } from "react";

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
    " text-white shrink-0 font-light border leading-[120%] " +
    " text-[3vw] " +
    " md:text-[1.6vw] " +
    " lg:text-[1.5vw] ",
  MemberIcon: " h-[4vw] w-auto mr-1 " + " md:h-[30px] md:mr-2 ",
  icon:
    " inline-block h-auto border " +
    " w-[1.3vw]" +
    " md:w-[1.8vw] " +
    " lg:w-[1.4vw] ",
};

const Containter = {
  section:
    " flex items-center justify-center w-full " + " mb-10 " + " md:mb-20 ", //full w like outer div
  //full w like the section
  blueBox:
    " gradient-blue flex items-center w-full shadow-sm " +
    " md:shadow-lg " +
    BoxImgRounded,
  textBox: ` w-full ${BoxImgMargin} flex flex-col border `, //set h = img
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
  member: number;
  contact: {
    IG: string;
    FB: string;
    other: string;
  };
};

type NameSectionProps = {
  receivedData?: NameDataType;
};

const NameSection = ({ receivedData }: NameSectionProps) => {
  if (!receivedData) return null;

  if (receivedData.type === "club") {
    const { values, setFieldValue } = useFormikContext<any>();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState(values.img);
    const handleImgOnclick = () => {
      fileInputRef.current?.click();
    };
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreview(reader.result as string); // update preview
          setFieldValue(`img`, reader.result); // update Formik value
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
          <img
            className={Object.img}
            src={preview}
            onClick={handleImgOnclick}
          ></img>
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
                  type="number"
                  name="member"
                  placeholder="0"
                  className={
                    Header_Text.h3 +
                    "mr-3 text-end w-[2.2vw] border appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance:textfield]"
                  }
                  maxLength={limit.member}
                />
                <PencilWhite className={Header_Text.icon} />
                คน
              </p>
            </div>
            <div className="flex flex-col">
              <div className="flex">
                <p className={Header_Text.p1}>IG : </p>
                <Field
                  type="text"
                  name="contact.IG"
                  placeholder="xxxxxxxx"
                  className={Header_Text.p1}
                  maxLength={limit.contact}
                />
                <PencilWhite className={Header_Text.icon} />
              </div>
              <div className="flex">
                <p className={Header_Text.p1}>FB : </p>
                <Field
                  type="text"
                  name="contact.FB"
                  placeholder="xxxxxxxx"
                  className={Header_Text.p1}
                  maxLength={limit.contact}
                />
                <PencilWhite className={Header_Text.icon} />
              </div>
              <div className="flex">
                <p className={Header_Text.p1}>อื่นๆ : </p>
                <Field
                  type="text"
                  name="contact.other"
                  placeholder="xxxxxxxx"
                  className={Header_Text.p1}
                  maxLength={limit.contact}
                />
                <PencilWhite className={Header_Text.icon} />
              </div>

              {/*<p className={Header_Text.p1}>
                IG : {receivedData.contact.IG}
                <PencilWhite className={Header_Text.icon} />
              </p> <p className={Header_Text.p1}>
                FB : {receivedData.contact.FaceBook}
                <PencilWhite className={Header_Text.icon} />
              </p>
              <p className={Header_Text.p1}>
                อื่นๆ : {receivedData.contact.other}
                <PencilWhite className={Header_Text.icon} />
              </p>*/}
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
              <p className={Header_Text.h3}>
                สมาชิก
                <Field
                  type="number"
                  name="member"
                  placeholder="0"
                  className={
                    Header_Text.h3 +
                    " w-[2.2vw] border appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-moz-appearance:textfield] text-end"
                  }
                  maxLength={limit.member}
                />
                <PencilWhite className={Header_Text.icon + " ml-2 "} />
                คน
              </p>
            </div>
            <div className="flex flex-col">
              <div className="flex  justify-center border">
                <p className={Header_Text.p1}>IG : </p>
                <Field
                  type="text"
                  name="contact.IG"
                  placeholder="XXXXXXXXXXXXX"
                  className={Header_Text.p1 + "w-[200px]"}
                  maxLength={limit.contact}
                />
                <PencilWhite className={Header_Text.icon} />
              </div>
              <div className="flex justify-center">
                <p className={Header_Text.p1}>FB : </p>
                <Field
                  type="text"
                  name="contact.FB"
                  placeholder="XXXXXXXXXXXXX"
                  className={Header_Text.p1 + "w-[200px]"}
                  maxLength={limit.contact}
                />
                <PencilWhite className={Header_Text.icon} />
              </div>
              <div className="flex justify-center">
                <p className={Header_Text.p1}>อื่นๆ : </p>
                <Field
                  type="text"
                  name="contact.other"
                  placeholder="XXXXXXXXXXXXX"
                  className={Header_Text.p1 + "w-[200px]"}
                  maxLength={limit.contact}
                />
                <PencilWhite className={Header_Text.icon} />
              </div>
              {/*<p className={Header_Text.h3 + " text-center "}>
                IG : {receivedData.contact.IG}
                <PencilWhite className={Header_Text.icon} />
              </p>
              <p className={Header_Text.h3 + " text-center "}>
                FB : {receivedData.contact.FB}
                <PencilWhite className={Header_Text.icon} />
              </p>
              <p className={Header_Text.h3 + " text-center "}>
                อื่นๆ : {receivedData.contact.other}
                <PencilWhite className={Header_Text.icon} />
              </p> */}
            </div>
          </div>
        </div>
      </section>
    );
};

export default NameSection;
