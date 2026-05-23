export type TechItem = {
  name: string;
  color: string;
  url?: string;
};

export type StackCategory = {
  id: string;
  title: string;
  description: string;
  icon: string;
  items: TechItem[];
};

export const stackCategories: StackCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    description: "Интерфейсы и клиентская логика",
    icon: "◈",
    items: [
      { name: "React", color: "#61dafb", url: "https://react.dev" },
      { name: "Next.js", color: "#ffffff", url: "https://nextjs.org" },
      { name: "Vue.js", color: "#42b883", url: "https://vuejs.org" },
      { name: "Tailwind CSS", color: "#38bdf8", url: "https://tailwindcss.com" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    description: "API, сервисы и серверная логика",
    icon: "⬡",
    items: [
      { name: "Node.js", color: "#68a063", url: "https://nodejs.org" },
      { name: "NestJS", color: "#e0234e", url: "https://nestjs.com" },
      { name: "FastAPI", color: "#009688", url: "https://fastapi.tiangolo.com" },
      { name: "Python", color: "#ffd43b", url: "https://www.python.org" },
    ],
  },
  {
    id: "bots",
    title: "Боты и мессенджеры",
    description: "Telegram, Discord и автоматизация",
    icon: "◎",
    items: [
      { name: "aiogram", color: "#29b6f6", url: "https://aiogram.dev" },
      { name: "Telethon", color: "#0088cc", url: "https://docs.telethon.dev" },
      {
        name: "discord.py",
        color: "#5865f2",
        url: "https://discordpy.readthedocs.io",
      },
    ],
  },
  {
    id: "database",
    title: "Базы данных",
    description: "Хранение и работа с данными",
    icon: "▣",
    items: [
      { name: "PostgreSQL", color: "#336791", url: "https://www.postgresql.org" },
      { name: "MySQL", color: "#00758f", url: "https://www.mysql.com" },
      { name: "SQLite", color: "#003b57", url: "https://www.sqlite.org" },
      { name: "SQLModel", color: "#ff6b6b", url: "https://sqlmodel.tiangolo.com" },
    ],
  },
  {
    id: "automation",
    title: "Автоматизация",
    description: "Браузерная автоматизация и обход защит",
    icon: "⟡",
    items: [
      { name: "Playwright", color: "#2ead33", url: "https://playwright.dev" },
      { name: "Selenium", color: "#43b02a", url: "https://www.selenium.dev" },
      { name: "Capsolver", color: "#f59e0b", url: "https://www.capsolver.com" },
    ],
  },
  {
    id: "devops",
    title: "DevOps",
    description: "Linux, контейнеризация и деплой",
    icon: "◇",
    items: [
      { name: "Linux", color: "#fcc624" },
      { name: "Docker", color: "#2496ed", url: "https://www.docker.com" },
      { name: "PM2", color: "#2b037a", url: "https://pm2.keymetrics.io" },
    ],
  },
];
