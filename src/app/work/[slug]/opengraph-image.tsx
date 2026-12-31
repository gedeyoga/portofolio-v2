import { ImageResponse } from "next/og";

import { getProject, getProjects } from "@/lib/content";

export const alt = "Selected work — Gede Yoga";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function Image({ params }: Props) {
  const { slug } = await params;
  const project = await getProject(slug);
  const title = project?.title ?? "Selected work";
  const meta = project ? `${project.client} · ${project.year}` : "Gede Yoga";

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 80,
        background: "#0b0b0c",
        color: "#f3f1ea",
      }}
    >
      <div style={{ display: "flex", fontSize: 30, fontFamily: "monospace", color: "#8ca6e8" }}>
        {project?.rowCategory ?? "PROJECT"}
      </div>
      <div style={{ display: "flex", fontSize: 112, lineHeight: 1 }}>{title}</div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 30,
          fontFamily: "monospace",
        }}
      >
        <span>{meta}</span>
        <span>GEDE YOGA ©</span>
      </div>
    </div>,
    size,
  );
}
