"use client";

import { useCallback, useRef, useState } from "react";

interface FileUploadProps {
  fieldId: string;
  label: string;
  helpText?: string;
  files: string[];
  onFilesChange: (files: string[]) => void;
  accept?: string;
  multiple?: boolean;
  maxFiles?: number;
  maxSizeMB?: number;
  error?: string;
}

export default function FileUpload({
  fieldId,
  label,
  helpText,
  files,
  onFilesChange,
  accept = "image/*,.pdf",
  multiple = true,
  maxFiles = 10,
  maxSizeMB = 5,
  error,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const processFiles = useCallback(
    async (fileList: FileList) => {
      const newFiles: string[] = [];
      const remaining = maxFiles - files.length;

      for (let i = 0; i < Math.min(fileList.length, remaining); i++) {
        const file = fileList[i];
        if (file.size > maxSizeMB * 1024 * 1024) continue;

        const dataUrl = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });

        // Compress images
        if (file.type.startsWith("image/")) {
          const compressed = await compressImage(dataUrl, 1200, 0.7);
          newFiles.push(compressed);
        } else {
          newFiles.push(dataUrl);
        }
      }

      onFilesChange([...files, ...newFiles]);
    },
    [files, onFilesChange, maxFiles, maxSizeMB]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      if (e.dataTransfer.files.length > 0) {
        processFiles(e.dataTransfer.files);
      }
    },
    [processFiles]
  );

  const handleRemove = (index: number) => {
    onFilesChange(files.filter((_, i) => i !== index));
  };

  return (
    <div className="flex flex-col gap-2" id={`field-${fieldId}`}>
      <span className="text-sm font-medium text-primary-800">{label}</span>

      <div
        className={`
          border-2 border-dashed rounded-xl p-6
          flex flex-col items-center justify-center gap-3
          cursor-pointer transition-colors duration-150
          ${
            dragging
              ? "border-primary-500 bg-primary-50"
              : error
              ? "border-error bg-error-light"
              : "border-gray-300 bg-gray-50 hover:border-primary-300 hover:bg-primary-50/50"
          }
        `}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        <svg
          className="w-10 h-10 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
          />
        </svg>
        <p className="text-sm text-gray-500">לחץ כאן להעלאת קובץ או גרור קבצים</p>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          onChange={(e) => {
            if (e.target.files) processFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>

      {helpText && <p className="text-xs text-gray-500">{helpText}</p>}
      {error && (
        <p className="text-sm text-error" role="alert">
          {error}
        </p>
      )}

      {files.length > 0 && (
        <div className="grid grid-cols-3 gap-2 mt-2">
          {files.map((dataUrl, i) => (
            <div key={i} className="relative group">
              {dataUrl.startsWith("data:image") ? (
                <img
                  src={dataUrl}
                  alt={`קובץ ${i + 1}`}
                  className="w-full h-24 object-cover rounded-lg border border-gray-200"
                />
              ) : (
                <div className="w-full h-24 rounded-lg border border-gray-200 bg-gray-100 flex items-center justify-center">
                  <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                  </svg>
                </div>
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemove(i);
                }}
                className="absolute top-1 start-1 w-6 h-6 rounded-full bg-error text-white text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label={`הסר קובץ ${i + 1}`}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

async function compressImage(
  dataUrl: string,
  maxWidth: number,
  quality: number
): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      let { width, height } = img;

      if (width > maxWidth) {
        height = (height * maxWidth) / width;
        width = maxWidth;
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL("image/jpeg", quality));
    };
    img.src = dataUrl;
  });
}
