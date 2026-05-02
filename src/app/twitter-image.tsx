import { ImageResponse } from "next/og";

import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_OWNER_NAME,
  SITE_STUDENT_ID,
} from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(135deg, #0f172a 0%, #1d4ed8 45%, #7c3aed 100%)",
          color: "white",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "64px",
          fontSize: 48,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 24,
            fontWeight: 600,
            color: "#dbeafe",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          <span>{SITE_OWNER_NAME}</span>
          <span>MSSV {SITE_STUDENT_ID}</span>
        </div>
        <div style={{ marginTop: 22, fontSize: 64, fontWeight: 700 }}>{SITE_NAME}</div>
        <div style={{ marginTop: 24, maxWidth: 920, fontSize: 32, color: "#dbeafe" }}>
          {SITE_DESCRIPTION}
        </div>
      </div>
    ),
    size,
  );
}
