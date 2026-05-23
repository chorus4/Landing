import type { StackCategory } from "../data/stack";
import { TechBadge } from "./TechBadge";

type StackCardProps = {
  category: StackCategory;
  index: number;
};

export function StackCard({ category, index }: StackCardProps) {
  return (
    <article
      className="animate-fade-up group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#12121a]/80 p-6 backdrop-blur-sm transition-all duration-500 hover:border-white/[0.14] hover:bg-[#16161f]"
      style={{ animationDelay: `${0.15 + index * 0.08}s`, opacity: 0 }}
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-violet-500/5 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

      <header className="mb-5 flex items-start gap-4">
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/20 bg-violet-500/10 font-mono text-lg text-violet-300"
          aria-hidden
        >
          {category.icon}
        </span>
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-white">
            {category.title}
          </h3>
          <p className="mt-0.5 text-sm text-zinc-500">{category.description}</p>
        </div>
      </header>

      <div className="flex flex-wrap gap-2">
        {category.items.map((item) => (
          <TechBadge
            key={item.name}
            name={item.name}
            color={item.color}
            url={item.url}
          />
        ))}
      </div>
    </article>
  );
}
