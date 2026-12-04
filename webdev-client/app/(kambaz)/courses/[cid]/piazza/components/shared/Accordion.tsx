import type { ReactNode } from "react";

export type AccordionProps = {
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
};

export default function Accordion({
  title,
  children,
  defaultOpen = true,
}: AccordionProps) {
  return (
    <details open={defaultOpen} className="border-b border-neutral-200">
      <summary className="cursor-pointer list-none py-2 text-sm font-semibold">
        {title}
      </summary>
      <div className="pb-2">{children}</div>
    </details>
  );
}
