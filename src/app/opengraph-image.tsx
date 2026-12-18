import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #061124 0%, #0B2249 55%, #163870 100%)",
          color: "#ffffff",
          border: "8px solid #D4AF37",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              fontSize: 22,
              letterSpacing: 6,
              color: "#D4AF37",
              textTransform: "uppercase",
            }}
          >
            AAMIRA INFRAVENTURE PVT. LTD.
          </div>
          <div
            style={{
              fontSize: 18,
              color: "#CBD5E1",
            }}
          >
            PAN-INDIA &bull; TURNKEY EPC &amp; INFRASTRUCTURE
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 60,
              fontWeight: 700,
              lineHeight: 1.1,
              color: "#FFFFFF",
            }}
          >
            Building Today. Shaping Tomorrow.
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#E2E8F0",
              maxWidth: 920,
            }}
          >
            Turnkey Design &amp; Build, Civil Infrastructure, Hospitals, Hotels, High Streets &amp; Industrial Execution
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(212, 175, 55, 0.35)",
            paddingTop: 24,
            fontSize: 20,
            color: "#E6C86B",
          }}
        >
          <div>aamirainfraventure.com</div>
          <div>+91 98525-90489 &bull; info@aamirainfra.com</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
