"use client";

import { useState } from "react";

export default function FileUpload() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  function handleFileChange(e: any) {
    const file = e.target.files[0];
    if (!file) return;

    setSelectedFile(file);
  }

  return (
    <label
      htmlFor="fileInput"
      className="block cursor-pointer rounded-xl border-2 border-dashed border-line p-6 text-center transition hover:border-teal hover:bg-[#edf4f3]/30"
    >
      <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-[#edf4f3] text-xl text-teal">
        ↑
      </div>

      {selectedFile ? (
        <p className="mt-3 text-sm">{selectedFile.name}</p>
      ) : (
        <>
          <p className="mt-3 text-sm font-semibold">Select files to upload</p>
          <p className="mt-1 text-xs muted">
            PDF, DOCX, PNG, JPG, ZIP and other common formats
          </p>
        </>
      )}

      <input
        id="fileInput"
        type="file"
        multiple
        className="hidden"
        onChange={handleFileChange}
      />
    </label>
  );
}
