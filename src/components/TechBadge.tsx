import type { CSSProperties } from "react";

type TechBadgeProps = {
  name: string;
  color: string;
  url?: string;
};

const badgeClassName =
  "group inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 text-sm font-medium text-zinc-200 transition-all duration-300 hover:border-white/[0.15] hover:bg-white/[0.06] hover:shadow-[0_0_20px_-4px_var(--badge-glow)]";

function BadgeContent({ name, color }: Pick<TechBadgeProps, "name" | "color">) {
  return (
    <>
      <span
        className="h-2 w-2 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-125"
        style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}88` }}
      />
      {name}
    </>
  );
}

export function TechBadge({ name, color, url }: TechBadgeProps) {
  const style = { "--badge-glow": `${color}66` } as CSSProperties;

  if (!url) {
    return (
      <span className={badgeClassName} style={style}>
        <BadgeContent name={name} color={color} />
      </span>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      title={`${name} — официальный сайт`}
      className={`${badgeClassName} cursor-pointer no-underline`}
      style={style}
    >
      <BadgeContent name={name} color={color} />
    </a>
  );
}
