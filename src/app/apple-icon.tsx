import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0e14",
        }}
      >
        <svg width="144" height="144" viewBox="0 0 40 40" fill="none">
          <path d="M7 2H33L38 7V33L33 38H7L2 33V7Z" fill="#f28232" />
          <path
            d="M11 11V29L19.5 16L20.5 24L29 11V29"
            stroke="#0a0e14"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    size
  );
}
