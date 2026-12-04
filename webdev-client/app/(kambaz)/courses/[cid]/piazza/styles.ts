export const btnPrimary =
  "rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700";

export const btnSecondary =
  "rounded border border-neutral-300 px-3 py-1.5 text-sm hover:bg-neutral-50";

export const btnDanger =
  "rounded border border-neutral-300 px-3 py-1.5 text-sm text-red-600 disabled:opacity-40";

export const btnLink =
  "border-0 bg-transparent text-sm text-blue-700 hover:underline";

export const btnGhost = "border-0 bg-transparent text-sm text-neutral-700";

export const btnIcon = "h-8 w-8 border-0 bg-transparent";

export const inputClass = "rounded border border-neutral-300 px-2 py-1 text-sm";

export const inputFull = `w-full ${inputClass}`;

export const textareaClass = `w-full ${inputClass}`;

export const labelClass = "text-sm font-medium";

export const errorText = "mt-1 text-sm text-red-600";

export const mutedText = "text-sm text-neutral-500";

export const sectionTitle = "font-semibold";

export const tabIdle =
  "pb-1 text-sm text-neutral-600 no-underline hover:text-neutral-900";

export const tabActive =
  "border-b-2 border-blue-600 font-semibold text-blue-700";

export const tabClass =
  "pb-1 text-neutral-600 no-underline hover:text-neutral-900";

export function folderChipClass(active: boolean) {
  return active
    ? "font-semibold text-blue-700 underline"
    : "text-neutral-600 hover:text-neutral-900";
}
