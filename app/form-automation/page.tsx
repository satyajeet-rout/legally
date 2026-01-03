"use client";

import { useRouter } from "next/navigation";
import { FileUpload } from "@/components/FileUpload";

const HomePage = () => {
  const router = useRouter();

  const handleFileSelect = (file: File) => {
    // Create an object URL for the file
    const fileUrl = URL.createObjectURL(file);

    // Option 1: Navigate with query param (recommended)
    router.push(
      `/form-automation/fill-form?fileUrl=${encodeURIComponent(fileUrl)}`
    );

    // Option 2 (alternate): Use sessionStorage (if too large for query params)
    // sessionStorage.setItem("uploadFileUrl", fileUrl);
    // router.push("/fill-form");
  };

  return <FileUpload onFileSelect={handleFileSelect} />;
};

export default HomePage;
