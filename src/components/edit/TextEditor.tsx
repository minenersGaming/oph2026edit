"use client";
import React, { useRef, useState, useEffect } from "react";
import dynamic from "next/dynamic";
import EmojiPicker from "emoji-picker-react";
import "react-quill-new/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

// Add types
type ReactQuillType = any;

interface EmojiClickData {
  emoji: string;
}

interface EditorProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export default function TextEditor({
  value,
  onChange,
  className,
}: EditorProps) {
  const quillRef = useRef<ReactQuillType>(null);
  const [content, setContent] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);

  useEffect(() => {
    setContent(value);
  }, [value]);

  const modules = {
    toolbar: {
      container: [
        ["bold", "italic", "underline"],
        [{ list: "ordered" }, { list: "bullet" }],
        ["emoji"],
      ],
      handlers: {
        emoji: () => setShowEmoji(!showEmoji),
      },
    },
  };

  const handleEmojiClick = (emojiObject: EmojiClickData) => {
    const editor = quillRef.current?.getEditor();
    if (editor) {
      const index = editor.getSelection()?.index || 0;
      editor.insertText(index, emojiObject.emoji);
      editor.setSelection(index + emojiObject.emoji.length);
      // Update both internal state and parent state
      // Get the full HTML content instead of just text
      const newValue = editor.root.innerHTML;
      setContent(newValue);
      onChange(newValue);
    }
  };

  const handleChange = (value: string) => {
    setContent(value);
    onChange(value);
  };

  return (
    <div
      className={`bg-white border  w-full rounded shadow relative ${className} `}
    >
      <ReactQuill
        // @ts-expect-error - react-quill-new uses legacy ref pattern
        ref={(el: ReactQuillType) => {
          quillRef.current = el;
        }}
        value={content}
        onChange={handleChange}
        modules={modules}
        theme="snow"
        placeholder="Type here..."
      />

      {showEmoji && (
        <div className="absolute top-12 right-4 z-50 shadow-lg">
          <EmojiPicker onEmojiClick={handleEmojiClick} />
        </div>
      )}
    </div>
  );
}
