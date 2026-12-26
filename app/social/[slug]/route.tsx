import { ImageResponse } from "next/og";
import { getProject, projects } from "../../constants/projects";

export function generateStaticParams() {
  return [{ slug: "home" }, ...projects.map(({ slug }) => ({ slug }))];
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = slug === "home" ? null : getProject(slug);
  if (slug !== "home" && !project) return new Response("Not found", { status: 404 });

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#101111", color: "#f5f5f5", padding: "68px 76px", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", fontSize: 23, fontWeight: 700, letterSpacing: 2, color: "#c3e41d" }}>
        <span>SAHIL SINGH</span><span style={{ color: "#a3a3a3", fontSize: 20, letterSpacing: 0 }}>sahilsingh.dev</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", color: "#c3e41d", fontSize: 25, fontWeight: 600 }}>{project ? `${project.company} / CASE STUDY` : "FRONTEND / MOBILE / AI"}</div>
        <div style={{ display: "flex", fontSize: project ? 62 : 72, fontWeight: 700, lineHeight: 1.12, letterSpacing: -2 }}>{project ? project.cardTitle : "Building reliable products at scale."}</div>
        <div style={{ display: "flex", fontSize: 30, color: "#d4d4d4", lineHeight: 1.3 }}>{project ? `${project.highlight} ${project.highlightContext}` : "Senior frontend & mobile engineer"}</div>
      </div>
      <div style={{ display: "flex", width: "100%", height: 4, background: "#c3e41d" }} />
    </div>,
    { width: 1200, height: 630 },
  );
}
