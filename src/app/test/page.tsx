"use client";

import { useState } from "react";
import TextEditor from "@/components/edit/TextEditor";

export default function TestEditorPage() {
  const [text, setText] = useState("Hello, type something...");

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Test Editor Page</h1>

      {/* Editor component */}
      <TextEditor value={text} onChange={setText} className="" />

      {/* Display live output */}
      <div className="mt-6 p-4 border rounded bg-gray-50">
        <h2 className="text-xl font-semibold mb-2">Live Output:</h2>
        <div>{text}</div>
      </div>
    </div>
  );
}
