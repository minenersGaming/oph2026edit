"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import "react-quill-new/dist/quill.snow.css";

const ReactQuillNew = dynamic(() => import("react-quill-new"), {
  ssr: false,
});

export default function Editor() {
  const [value, setValue] = useState("");
  return (
    <div style={{ padding: "2rem" }}>
      <ReactQuillNew theme="snow" value={value} onChange={setValue} />
      <div
        style={{ border: "1px solid #ddd", padding: "1rem", marginTop: "1rem" }}
        dangerouslySetInnerHTML={{ __html: value }}
      />
    </div>
  );
}
