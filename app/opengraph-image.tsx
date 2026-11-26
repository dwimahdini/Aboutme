import { ImageResponse } from "next/og";

// Kartu OG 1200x630 untuk WhatsApp / media sosial.
// Dibangkitkan Next.js dari file ini, memakai pas-foto yang sudah ada
// di public/pas-foto.jpg — jadi tidak perlu upload gambar biner baru.
export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function photoDataUrl(): Promise<string> {
  try {
    const res = await fetch("https://porto.mahdini.my.id/pas-foto.jpg");
    if (!res.ok) return "";
    const bytes = new Uint8Array(await res.arrayBuffer());
    let binary = "";
    bytes.forEach((b) => {
      binary += String.fromCharCode(b);
    });
    return `data:image/jpeg;base64,${btoa(binary)}`;
  } catch {
    return "";
  }
}

export default async function Image() {
  const photo = await photoDataUrl();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          backgroundColor: "#f4eee2",
          color: "#17130e",
          fontFamily: "sans-serif",
          padding: "48px 56px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 700,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#ef4a2f",
              color: "#fffaf0",
              border: "3px solid #17130e",
              borderRadius: 999,
              padding: "8px 20px",
              fontSize: 21,
              fontWeight: 800,
              letterSpacing: 2,
              width: 430,
              whiteSpace: "nowrap",
            }}
          >
            PORTOFOLIO • PEKANBARU
          </div>

          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, marginTop: 28 }}>
            Dwi Mahdini, S.T.
          </div>
          <div style={{ fontSize: 52, fontWeight: 800, lineHeight: 1.1 }}>
            Web Developer &amp;
          </div>
          <div style={{ fontSize: 52, fontWeight: 800, lineHeight: 1.1, color: "#ef4a2f" }}>
            AI Engineering
          </div>

          <div style={{ fontSize: 25, color: "#5b5147", marginTop: 26 }}>
            Next.js · Laravel · Hybrid RAG · Machine Learning
          </div>

          <div
            style={{
              width: 640,
              height: 3,
              backgroundColor: "#17130e",
              marginTop: 28,
            }}
          />

          <div style={{ fontSize: 23, marginTop: 18 }}>
            S1 Teknik Informatika — UIN Suska Riau
          </div>
          <div style={{ fontSize: 25, fontWeight: 800, color: "#2446d8", marginTop: 6 }}>
            porto.mahdini.my.id
          </div>
        </div>

        <div
          style={{
            display: "flex",
            width: 316,
            height: 534,
            marginLeft: 36,
            border: "4px solid #17130e",
            borderRadius: 20,
            overflow: "hidden",
            backgroundColor: "#c2361d",
            boxShadow: "10px 10px 0 #17130e",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={photo}
              alt="Dwi Mahdini"
              width={316}
              height={534}
              style={{ objectFit: "cover", width: 316, height: 534 }}
            />
          ) : (
            <div style={{ fontSize: 120, fontWeight: 800, color: "#fffaf0" }}>DM</div>
          )}
        </div>
      </div>
    ),
    { ...size },
  );
}
