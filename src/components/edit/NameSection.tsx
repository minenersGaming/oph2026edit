import type { dataType } from "@/constant/type";
import MemberIcon from "@/vectors/club_edit/member_icon";
import PencilWhite from "@/vectors/club_edit/pencil_white";

const BoxImgRounded =
  " rounded-xl " + " md:rounded-[30px] " + " lg:rounded-[2vw] ";
const BoxImgMargin = " m-[3vw] " + " md:m-[2.7vw] " + " lg:m-[2vw] ";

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
    " text-white shrink-0 font-light leading-[120%] " +
    " text-[3vw] " +
    " md:text-[1.6vw] " +
    " lg:text-[1.5vw] ",
  MemberIcon: " h-[4vw] w-auto mr-1 " + " md:h-[30px] md:mr-2 ",
  icon:
    " inline-block h-auto" + " w-[1.1vw]" + " md:w-[1.1vw] " + " lg:w-[1.1vw] ",
};

const Containter = {
  section:
    " flex items-center justify-center w-full " + " mb-5 " + " md:mb-10 ", //full w like outer div
  //full w like the section
  blueBox:
    " gradient-blue flex items-center w-full shadow-sm " +
    " md:shadow-lg " +
    BoxImgRounded,
  textBox: ` w-full ${BoxImgMargin} flex flex-col border `, //set h = img
};

const Object = {
  img: ` w-[30%] ${BoxImgMargin} aspect-square shadow-sm ` + BoxImgRounded,
  whiteLine:
    " bg-white rounded-full " +
    " h-[27vw] w-[4px] " +
    " md:h-[23vw] md:w-[5px] " +
    " lg:h-[17vw] ",
};

type NameSectionProps = {
  receivedData?: dataType;
};

const NameSection = ({ receivedData }: NameSectionProps) => {
  if (!receivedData) return null;

  if (receivedData.type === "club")
    return (
      <section className={Containter.section}>
        <div className={Containter.blueBox}>
          <img className={Object.img} src={receivedData.img}></img>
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
              <p className={Header_Text.h3}>สมาชิก {receivedData.member} คน</p>
            </div>
            <div className="flex flex-col">
              <p className={Header_Text.p1}>
                IG : {receivedData.contact.IG}
                <PencilWhite className={Header_Text.icon} />
              </p>
              <p className={Header_Text.p1}>
                FB : {receivedData.contact.FaceBook}
                <PencilWhite className={Header_Text.icon} />
              </p>
              <p className={Header_Text.p1}>
                อื่นๆ : {receivedData.contact.other}
                <PencilWhite className={Header_Text.icon} />
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  else
    return (
      <section className={Containter.section}>
        <div className={Containter.blueBox}>
          <div className={`${Containter.textBox} w-full justify-center`}>
            <p className={`font-bold text-center ${Header_Text.h1}`}>
              {receivedData.thaiName}
            </p>
            <div className="flex my-1 md:my-3 justify-center items-center">
              <MemberIcon className={Header_Text.MemberIcon} />
              <p className={Header_Text.h3}>สมาชิก {receivedData.member} คน</p>
            </div>
            <div className="flex flex-col">
              <p className={Header_Text.h3 + " text-center "}>
                IG : {receivedData.contact.IG}
                <PencilWhite className={Header_Text.icon} />
              </p>
              <p className={Header_Text.h3 + " text-center "}>
                FB : {receivedData.contact.FaceBook}
                <PencilWhite className={Header_Text.icon} />
              </p>
              <p className={Header_Text.h3 + " text-center "}>
                อื่นๆ : {receivedData.contact.other}
                <PencilWhite className={Header_Text.icon} />
              </p>
            </div>
          </div>
        </div>
      </section>
    );
};

export default NameSection;
