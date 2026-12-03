import { useState } from "react";

export default function PostsSidebar({
  selectedFolderId,
}: {
  selectedFolderId: string | null;
}) {
  const [expanded, setExpanded] = useState(false);

  const toggleExpanded = () => {
    setExpanded(!expanded);
  };

  if (!expanded) {
    return (
      <div id="wd-pazza-lops" className="w-auto">
        <button type="button" onClick={toggleExpanded} className="h-8 w-8">
          ▶
        </button>
      </div>
    );
  }

  return (
    <div id="wd-pazza-lops" className="w-72">
      <div className="mb-2 flex gap-2">
        <button type="button" onClick={toggleExpanded} className="h-8 w-8">
          ◀
        </button>
        <button
          type="button"
          className="rounded bg-blue-600 px-2 py-1 text-sm text-white"
        >
          New Post
        </button>
      </div>
      <input
        placeholder="Search posts..."
        className="mb-3 w-full rounded border px-2 py-1 text-sm"
      />
      <p className="text-sm text-neutral-500">
        Posts list… filter: {selectedFolderId ?? "all"}
      </p>
    </div>
  );
}
