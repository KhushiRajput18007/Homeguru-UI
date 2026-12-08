"use client";

import * as LucideIcons from "lucide-react";

interface IconPlaceholderProps {
  lucide?: string;
  tabler?: string;
  hugeicons?: string;
  phosphor?: string;
  remixicon?: string;
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}

export function IconPlaceholder({
  lucide,
  className,
  "aria-hidden": ariaHidden = true,
}: IconPlaceholderProps) {
  const icons = LucideIcons as unknown as Record<
    string,
    React.ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>
  >;
  const Icon = (lucide && icons[lucide]) || LucideIcons.Circle;
  return <Icon className={className} aria-hidden={ariaHidden} />;
}
