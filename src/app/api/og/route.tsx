import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

/**
 * A letter outside the built-in Latin font makes next/og download a font from
 * Google, with no time limit. One stalled download held this route for 300s.
 */
const RENDER_LIMIT_MS = 8_000;

/** What the built-in font can draw without a download. */
const NOT_IN_BUILT_IN_FONT = /[^\u0020-\u007e\u00a0-\u00ff\u2013\u2014\u2018\u2019\u201c\u201d\u2026\u20ac\u2122]/g;

const HEADERS = {
  "Cache-Control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
  "CDN-Cache-Control": "public, max-age=86400",
  "Vercel-CDN-Cache-Control": "public, max-age=86400",
};

/** The plain version is a stand-in, so it is kept for five minutes only. */
const PLAIN_HEADERS = {
  "Cache-Control": "public, max-age=300, s-maxage=300",
  "CDN-Cache-Control": "public, max-age=300",
  "Vercel-CDN-Cache-Control": "public, max-age=300",
};

interface ShareCardInput {
  title: string;
  entityA: string;
  entityB: string;
  category: string;
  type: string;
  multiEntities: string[];
}

/** "Škoda" becomes "Skoda", "é" stays, and an arrow or another script goes. */
function plain(text: string): string {
  return text
    .normalize("NFC")
    .replace(NOT_IN_BUILT_IN_FONT, (letter) => letter.normalize("NFD").replace(NOT_IN_BUILT_IN_FONT, ""))
    .replace(/\s+/g, " ")
    .trim();
}

function plainInput(input: ShareCardInput): ShareCardInput {
  return {
    title: plain(input.title) || "Compare Anything",
    entityA: plain(input.entityA),
    entityB: plain(input.entityB),
    category: plain(input.category),
    type: input.type,
    multiEntities: input.multiEntities.map(plain).filter((name) => name.length > 0),
  };
}

function render(input: ShareCardInput): Promise<ArrayBuffer> {
  return new ImageResponse(<ShareCard {...input} />, { width: 1200, height: 630 }).arrayBuffer();
}

/** The picture, or null when drawing failed or ran past the limit. */
async function renderInTime(input: ShareCardInput): Promise<ArrayBuffer | null> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const limit = new Promise<null>((resolve) => {
    timer = setTimeout(() => resolve(null), RENDER_LIMIT_MS);
  });
  try {
    return await Promise.race([render(input), limit]);
  } catch (err) {
    console.warn("og: drawing failed, sending the plain version:", err);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const title = searchParams.get("title") || "Compare Anything";
  const entityA = searchParams.get("a") || "";
  const entityB = searchParams.get("b") || "";
  const category = searchParams.get("cat") || "";
  const type = searchParams.get("type") || "comparison"; // comparison, multi, category, home
  // entities param: pipe-separated names for type=multi (e.g. "ChatGPT|Claude|Gemini")
  const entitiesParam = searchParams.get("entities") || "";
  const multiEntities = entitiesParam
    ? entitiesParam
        .split("|")
        .map((s) => s.trim())
        .filter((s) => s.length > 0)
        .slice(0, 5) // cap at 5 for layout
    : [];

  const input = { title, entityA, entityB, category, type, multiEntities };
  const picture = await renderInTime(input);
  const body = picture ?? (await render(plainInput(input)));
  return new Response(body, {
    headers: { "Content-Type": "image/png", ...(picture ? HEADERS : PLAIN_HEADERS) },
  });
}

function ShareCard({ title, entityA, entityB, category, type, multiEntities }: ShareCardInput) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 40%, #7c3aed 100%)",
        padding: "60px",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Top bar */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "40px" }}>
        <div
          style={{
            width: "44px",
            height: "44px",
            background: "rgba(255,255,255,0.2)",
            borderRadius: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontSize: "18px",
            fontWeight: 800,
          }}
        >
          VS
        </div>
        <span style={{ color: "rgba(255,255,255,0.8)", fontSize: "20px", fontWeight: 600 }}>
          aversusb.net
        </span>
        {category && (
          <span
            style={{
              color: "white",
              fontSize: "14px",
              fontWeight: 600,
              background: "rgba(255,255,255,0.15)",
              padding: "4px 12px",
              borderRadius: "20px",
              marginLeft: "auto",
              textTransform: "capitalize",
            }}
          >
            {category}
          </span>
        )}
      </div>

      {type === "multi" && multiEntities.length >= 3 ? (
        <MultiEntityLayout entities={multiEntities} />
      ) : type === "comparison" && entityA && entityB ? (
        /* VS Layout */
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "40px",
          }}
        >
          {/* Entity A */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
            <div
              style={{
                width: "120px",
                height: "120px",
                borderRadius: "60px",
                background: "rgba(255,255,255,0.15)",
                border: "3px solid rgba(255,255,255,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "48px",
                fontWeight: 800,
                color: "white",
                marginBottom: "16px",
              }}
            >
              {entityA.charAt(0).toUpperCase()}
            </div>
            <span
              style={{
                color: "white",
                fontSize: "28px",
                fontWeight: 700,
                textAlign: "center",
                maxWidth: "300px",
                lineHeight: 1.2,
              }}
            >
              {entityA}
            </span>
          </div>

          {/* VS Badge */}
          <div
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "40px",
              background: "rgba(0,0,0,0.3)",
              border: "3px solid rgba(255,255,255,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 900,
              color: "white",
              flexShrink: 0,
            }}
          >
            VS
          </div>

          {/* Entity B */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
            <div
              style={{
                width: "120px",
                height: "120px",
                borderRadius: "60px",
                background: "rgba(255,255,255,0.1)",
                border: "3px solid rgba(255,255,255,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "48px",
                fontWeight: 800,
                color: "rgba(255,255,255,0.9)",
                marginBottom: "16px",
              }}
            >
              {entityB.charAt(0).toUpperCase()}
            </div>
            <span
              style={{
                color: "rgba(255,255,255,0.9)",
                fontSize: "28px",
                fontWeight: 700,
                textAlign: "center",
                maxWidth: "300px",
                lineHeight: 1.2,
              }}
            >
              {entityB}
            </span>
          </div>
        </div>
      ) : (
        /* Generic layout */
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              color: "white",
              fontSize: "52px",
              fontWeight: 800,
              lineHeight: 1.15,
              maxWidth: "900px",
            }}
          >
            {title}
          </span>
        </div>
      )}

      {/* Bottom tagline */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "30px" }}>
        <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "16px" }}>
          The fastest way to compare anything
        </span>
        <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "14px" }}>
          2026
        </span>
      </div>
    </div>
  );
}

function MultiEntityLayout({ entities }: { entities: string[] }) {
  const n = entities.length;
  // 3 entities → big cards. 4 → medium. 5 → small.
  const cardSize = n === 3 ? 140 : n === 4 ? 110 : 90;
  const fontInitial = n === 3 ? 56 : n === 4 ? 44 : 36;
  const fontName = n === 3 ? 26 : n === 4 ? 20 : 17;
  const maxNameWidth = n === 3 ? 240 : n === 4 ? 180 : 140;

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: n === 3 ? "32px" : "20px",
      }}
    >
      {entities.map((name, idx) => (
        <div
          key={`${idx}-${name}`}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            flex: 1,
          }}
        >
          <div
            style={{
              width: `${cardSize}px`,
              height: `${cardSize}px`,
              borderRadius: `${cardSize / 2}px`,
              background: idx === 0 ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.1)",
              border: "3px solid rgba(255,255,255,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: `${fontInitial}px`,
              fontWeight: 800,
              color: "white",
              marginBottom: "14px",
            }}
          >
            {(name.charAt(0) || "?").toUpperCase()}
          </div>
          <span
            style={{
              color: "white",
              fontSize: `${fontName}px`,
              fontWeight: 700,
              textAlign: "center",
              maxWidth: `${maxNameWidth}px`,
              lineHeight: 1.15,
            }}
          >
            {name}
          </span>
        </div>
      ))}
    </div>
  );
}
