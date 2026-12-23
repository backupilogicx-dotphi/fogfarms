"use client";

import React, { useCallback, useEffect, useState } from "react";

const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function randomCode(length = 6) {
  let out = "";
  for (let i = 0; i < length; i++) {
    out += CHARS[Math.floor(Math.random() * CHARS.length)];
  }
  return out;
}

function generateCaptchaDataUrl(code: string): string {
  const canvas = document.createElement("canvas");
  canvas.width = 180;
  canvas.height = 52;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, "#eef5ef");
  grad.addColorStop(1, "#d8eadb");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Noise lines
  for (let i = 0; i < 6; i++) {
    ctx.strokeStyle = `rgba(23, 57, 41, ${0.15 + Math.random() * 0.25})`;
    ctx.lineWidth = 1 + Math.random() * 1.2;
    ctx.beginPath();
    ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
    ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
    ctx.stroke();
  }

  // Noise dots
  for (let i = 0; i < 45; i++) {
    ctx.fillStyle = `rgba(23, 57, 41, ${0.15 + Math.random() * 0.3})`;
    ctx.beginPath();
    ctx.arc(
      Math.random() * canvas.width,
      Math.random() * canvas.height,
      1.2,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  // Draw characters with slight rotation & vertical jitter
  const charWidth = (canvas.width - 24) / code.length;
  for (let i = 0; i < code.length; i++) {
    const ch = code[i];
    const x = 16 + i * charWidth + charWidth * 0.35;
    const y = 34 + (Math.random() * 8 - 4);
    const angle = (Math.random() - 0.5) * 0.45;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.font = "bold 26px Georgia, serif";
    ctx.fillStyle = i % 2 === 0 ? "#173929" : "#245c3c";
    ctx.textAlign = "center";
    ctx.fillText(ch, 0, 0);
    ctx.restore();
  }

  return canvas.toDataURL("image/png");
}

interface ImageCaptchaProps {
  value: string;
  onChange: (val: string) => void;
  onExpectedChange: (expected: string) => void;
  refreshTrigger?: number;
  darkText?: boolean;
  error?: string;
}

export default function ImageCaptcha({
  value,
  onChange,
  onExpectedChange,
  refreshTrigger = 0,
  darkText = false,
  error,
}: ImageCaptchaProps) {
  const [imgSrc, setImgSrc] = useState<string>("");

  const regenerate = useCallback(() => {
    const code = randomCode(6);
    onExpectedChange(code);
    onChange("");
    setImgSrc(generateCaptchaDataUrl(code));
  }, [onChange, onExpectedChange]);

  useEffect(() => {
    regenerate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refreshTrigger]);

  return (
    <div className="mb-3">
      <div className="d-flex align-items-center gap-2 mb-2 flex-wrap">
        {imgSrc ? (
          <img
            src={imgSrc}
            alt="CAPTCHA verification"
            style={{
              height: "48px",
              width: "170px",
              borderRadius: "6px",
              border: "1px solid #b5cab8",
              userSelect: "none",
            }}
          />
        ) : (
          <div
            style={{
              height: "48px",
              width: "170px",
              borderRadius: "6px",
              background: "#eef5ef",
              border: "1px solid #b5cab8",
            }}
          />
        )}
        <button
          type="button"
          onClick={regenerate}
          className="btn btn-sm"
          title="Refresh CAPTCHA"
          aria-label="Refresh CAPTCHA"
          style={{
            height: "48px",
            padding: "0 14px",
            backgroundColor: "#eef5ef",
            color: "#173929",
            border: "1px solid #b5cab8",
          }}
        >
          <i className="fa-solid fa-rotate-right" />
        </button>
      </div>
      <input
        type="text"
        className={`form-control ${darkText ? "text-dark" : ""}`}
        placeholder="Enter CAPTCHA code"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="off"
        maxLength={6}
      />
      {error && (
        <small className="error-message d-block text-danger mt-1">
          {error}
        </small>
      )}
    </div>
  );
}
