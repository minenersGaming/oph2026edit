//we need to limit user file size before sending cause I will use temporary storage :0
"use client";

import { useState } from "react";

export default function UploadPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [pixels, setPixels] = useState<number[][][] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setPixels(null);
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const res = await fetch("/api/test/imgToPx", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const err = await res.text();
        throw new Error(err);
      }

      const data = await res.json();
      console.log("API response:", data);

      // ถ้า API คืน pixels array กลับมา
      if (data.pixels) setPixels(data.pixels);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Upload Image</h1>
      <input type="file" accept="image/*" onChange={handleFileChange} />
      <button
        onClick={handleUpload}
        disabled={!selectedFile || loading}
        style={{ marginLeft: "1rem" }}
      >
        {loading ? "Uploading..." : "Upload"}
      </button>

      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {pixels && (
        <div style={{ marginTop: "2rem" }}>
          <h2>Pixels Array</h2>
          <pre style={{ maxHeight: "300px", overflow: "auto" }}>
            {JSON.stringify(pixels, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
/**
 *
 * need to limit the file size
 * and I need to load string while upload//จะได้ส่งข้อมูลเร็วๆ
 */
