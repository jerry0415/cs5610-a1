"use client";

import dynamic from "next/dynamic";

// load when necessary
const Markdown = dynamic(
  () => import("@uiw/react-md-editor").then((m) => m.default.Markdown),
  { ssr: false }
);

export default function MarkdownView({ source }: { source: string }) {
  return (
    <div data-color-mode="light">
      <Markdown source={source} style={{ whiteSpace: "pre-wrap" }} />
    </div>
  );
}
