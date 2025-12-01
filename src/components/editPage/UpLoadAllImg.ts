import type { dataType } from "@/constant/type"
import { toast } from "react-toastify";
import { storage } from "@/lib/firebaseConfig";
import { ref, uploadString, getDownloadURL } from "firebase/storage";

const uploadImagetoFirebase = async (base64String:string, path:string ):Promise<string|null>=>{
     try {
    if (!base64String.startsWith("data:image")) {
      if (base64String.startsWith("http")) {
        return base64String;
      }
      throw new Error("Invalid image format");
    }

    const storageRef = ref(storage, path);
    await uploadString(storageRef, base64String, "data_url");
    const downloadURL = await getDownloadURL(storageRef);
    
    return downloadURL;
  } catch (error) {
    console.error("Error uploading image:", error);
    toast.error("เกิดข้อผิดพลาดในการอัปโหลดรูปภาพ");
    return null;
  }
}

export const uploadSectionImages = async (
  captureImg: string,
  basePath: string,
  sectionIndex: number
): Promise<{ captureimg: string } | null> => {
  try {
    const timestamp = Date.now();
    const captureImgPath = `${basePath}/section${sectionIndex}_capture_${timestamp}.jpg`;
    
    const captureImgUrl = await uploadImagetoFirebase(captureImg, captureImgPath);
    
    if (!captureImgUrl) throw new Error("Failed to upload capture image");

    return { captureimg: captureImgUrl };
  } catch (error) {
    console.error("Error uploading section images:", error);
    return null;
  }
};

const uploadLogo = async (
  logoBase64: string,
  basePath: string
): Promise<string | null> => {
  try {
    if (!logoBase64) return null;
    
    const timestamp = Date.now();
    const logoPath = `${basePath}/logo_${timestamp}.jpg`;
    
    return await uploadImagetoFirebase(logoBase64, logoPath);
  } catch (error) {
    console.error("Error uploading logo:", error);
    return null;
  }
};

const uploadReviewProfile = async (
  profileBase64: string,
  basePath: string,
  reviewIndex: number
): Promise<string | null> => {
  try {
    if (!profileBase64) return null;
    
    const timestamp = Date.now();
    const profilePath = `${basePath}/review${reviewIndex}_${timestamp}.jpg`;
    
    return await uploadImagetoFirebase(profileBase64, profilePath);
  } catch (error) {
    console.error("Error uploading review profile:", error);
    return null;
  }
};

export const uploadAllImg = async (values:dataType)=>{
    const basePath = `${values.tag}/${values.key}`;
    const uploadedData = { ...values };
    toast.info("กำลังอัปโหลดรูปภาพ");
    try{
        if(uploadedData.logo && uploadedData.logo.startsWith("data:image")){
            const logoUrl = await uploadLogo(uploadedData.logo, basePath);
            if (logoUrl) uploadedData.logo = logoUrl;
        }
        for(let i=0;i<3;i++){
            const section = uploadedData.section[i];
            if(section.captureimg && section.captureimg.startsWith("data:image")){
                const sectionUrl = await uploadSectionImages(section.captureimg,basePath,i);
                if(sectionUrl){
                    uploadedData.section[i].captureimg=sectionUrl.captureimg;
                }else{
                    throw new Error(`Faild to upload section ${i} images`);
                }
            }
        }
        for(let i=0;i<uploadedData.reviews.length;i++){
            const review = uploadedData.reviews[i];
            if(review.profile && review.profile.startsWith("data:image")){
                const profileUrl = await uploadReviewProfile(
                    review.profile,
                    basePath,
                    i
                );
                if(profileUrl) uploadedData.reviews[i].profile = profileUrl;
            }
        }
        toast.success("อัปโหลดรูปภาพสำเร็จ");
        return uploadedData;
    }catch(error){
        console.log(error);
        return null;
    }
};