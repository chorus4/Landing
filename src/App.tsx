import { stackCategories } from "./data/stack";
import { StackCard } from "./components/StackCard";

const focusAreas = [
  "Full-stack веб",
  "Telegram & Discord боты",
  "Браузерная автоматизация",
  "API и микросервисы",
];

export default function App() {
  const totalTools = stackCategories.reduce(
    (sum, cat) => sum + cat.items.length,
    0,
  );

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              radial-gradient(ellipse 80% 50% at 50% -20%, rgba(167, 139, 250, 0.25), transparent),
              radial-gradient(ellipse 60% 40% at 100% 50%, rgba(34, 211, 238, 0.08), transparent),
              radial-gradient(ellipse 50% 30% at 0% 80%, rgba(167, 139, 250, 0.1), transparent)
            `,
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <header className="mx-auto max-w-5xl px-6 pt-16 pb-8 sm:px-8 sm:pt-24">
        <div className="animate-fade-up flex items-center gap-3 text-sm font-mono text-violet-400/90">
          <span className="inline-block h-px w-8 bg-gradient-to-r from-violet-500 to-transparent" />
          developer / full-stack
        </div>

        <h1 className="animate-fade-up animate-delay-1 mt-6 text-5xl font-bold tracking-tight sm:text-7xl">
          <span className="bg-gradient-to-br from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
            Chorus
          </span>
        </h1>

        <p className="animate-fade-up animate-delay-2 mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400 sm:text-xl">
          Разработчик: веб-приложения, боты, автоматизация и интеграции.
          Собираю надёжные решения от интерфейса до базы данных и деплоя.
        </p>

        <div className="animate-fade-up animate-delay-3 mt-8 flex flex-wrap gap-2">
          {focusAreas.map((area) => (
            <span
              key={area}
              className="rounded-full border border-cyan-500/20 bg-cyan-500/5 px-4 py-1.5 text-sm text-cyan-200/90"
            >
              {area}
            </span>
          ))}
        </div>

        <div className="animate-fade-up animate-delay-4 mt-10 flex flex-wrap items-center gap-6 text-sm text-zinc-500">
          <span>
            <strong className="font-mono text-2xl font-semibold text-violet-300">
              {totalTools}
            </strong>{" "}
            инструментов в стеке
          </span>
          <span className="hidden h-4 w-px bg-white/10 sm:block" />
          <span>{stackCategories.length} направлений</span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 pb-24 sm:px-8">
        <section aria-labelledby="stack-heading">
          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <h2
                id="stack-heading"
                className="text-2xl font-semibold tracking-tight text-white sm:text-3xl"
              >
                Технологический стек
              </h2>
              <p className="mt-2 text-zinc-500">
                Сгруппировано по направлениям — от UI до инфраструктуры
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stackCategories.map((category, index) => (
              <StackCard key={category.id} category={category} index={index} />
            ))}
          </div>
        </section>

        <section className="animate-fade-up mt-16 rounded-2xl border border-white/[0.08] bg-gradient-to-br from-violet-500/10 via-transparent to-cyan-500/5 p-8 sm:p-10">
          <p className="font-mono text-sm text-violet-300/80">// contact</p>
          <h2 className="mt-2 text-xl font-semibold text-white sm:text-2xl">
            Готов к проектам и сотрудничеству
          </h2>
          <p className="mt-3 max-w-xl text-zinc-400">
            Напишите в Telegram или на форуме — обсудим задачу, сроки и стек под
            ваш проект.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://t.me/chorusDev"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-violet-500 px-5 py-2.5 text-sm font-medium text-white no-underline transition hover:bg-violet-400"
            >
              Telegram
            </a>
            <a
              href="https://github.com/chorus4"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-zinc-200 no-underline transition hover:border-white/20 hover:bg-white/10"
            >
              GitHub
            </a>
            <a
              href="https://lolz.live/members/9438753/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-5 py-2.5 text-sm font-medium text-emerald-200 no-underline transition hover:border-emerald-500/40 hover:bg-emerald-500/15"
            >
              Lolzteam
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.06] py-8 text-center text-sm text-zinc-600">
        <p>
          © {new Date().getFullYear()}{" "}
          <span className="font-medium text-zinc-500">Chorus</span>
        </p>
      </footer>
    </div>
  );
}
