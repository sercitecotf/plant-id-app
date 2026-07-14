"use client";

import { useId, useState } from "react";

interface CameraCaptureProps {
  onCapture: (file: File) => void;
  disabled?: boolean;
}

export default function CameraCapture({ onCapture, disabled }: CameraCaptureProps) {
  const inputId = useId();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreviewUrl(URL.createObjectURL(file));
    onCapture(file);
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {previewUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={previewUrl}
          alt="Foto de la planta seleccionada"
          className="w-full max-w-sm rounded-lg border border-gray-300 object-cover"
        />
      )}
      <input
        id={inputId}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleChange}
        disabled={disabled}
      />
      <label
        htmlFor={inputId}
        className={`w-full max-w-sm rounded-lg bg-green-700 px-6 py-3 text-white font-medium text-center block ${
          disabled ? "opacity-50 pointer-events-none" : "cursor-pointer"
        }`}
      >
        {previewUrl ? "Tomar otra foto" : "Hacer foto de la planta"}
      </label>
    </div>
  );
}
