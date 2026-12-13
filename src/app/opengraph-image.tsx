import { ImageResponse } from "next/og";

export const alt = "Lacrada — Escríbelo. Séllalo. Que lo abra.";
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
          background: "linear-gradient(180deg, #FFF8F9 0%, #F7DCE2 100%)",
          padding: "64px",
          fontFamily: "Georgia, serif",
          color: "#5A0F24",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 22,
              background: "#B3173A",
              color: "#FFF8F9",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
            }}
          >
            ♥
          </div>
          <div style={{ fontSize: 42, fontWeight: 700 }}>Lacrada</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 900 }}>
          <div style={{ fontSize: 72, lineHeight: 1.05, fontWeight: 700, letterSpacing: -2 }}>
            Escríbelo. Séllalo. Que lo abra.
          </div>
          <div style={{ fontSize: 30, lineHeight: 1.4, color: "#6A4F58", fontFamily: "Arial, sans-serif" }}>
            Crea una página-carta de amor con fotos, música y detalles. Compártela por un enlace único.
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 24, color: "#8A5A67", fontFamily: "Arial, sans-serif" }}>
          lacrada.com
        </div>
      </div>
    ),
    size
  );
}
