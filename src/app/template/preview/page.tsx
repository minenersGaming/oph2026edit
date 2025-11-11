import PreviewBg from "@/vectors/preview/PreviewBgMd";
import TemplateMd from "@/vectors/preview/TemplateMd";
import TemplateMdMiddle from "@/vectors/preview/TemplateMdMiddle";

export default function PreviewPage() {
  return (
    <>
      <div className="hidden md:block">
        <PreviewBg className="w-full h-auto absolute z-0" />
        <TemplateMdMiddle className="hidden relative md:translate-y-38 lg:translate-y-50 xl:translate-y-60 -translate-x-5 lg:-translate-x-10 mx-auto border translate md:block md:w-[570px] lg:w-[760px] xl:w-[960px] h-auto" />
      </div>
    </>
  );
}
