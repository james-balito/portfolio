// src/data/tech-stack.ts

// ── Frontend Icons ──────────────────────────────────────────────────────────
import reactIcon from "../assets/images/tech-stacks/react.webp";
import typescriptIcon from "../assets/images/tech-stacks/typescript.webp";
import tailwindIcon from "../assets/images/tech-stacks/tailwindcss.webp";
import bootstrapIcon from "../assets/images/tech-stacks/bootstrap.webp";
import gsapIcon from "../assets/images/tech-stacks/gsap.webp";
import htmlIcon from "../assets/images/tech-stacks/html5.webp";
import cssIcon from "../assets/images/tech-stacks/css3.webp";
import jsIcon from "../assets/images/tech-stacks/javascript.webp";
import alpineJSIcon from "../assets/images/tech-stacks/alpinejs.webp";
import vueIcon from "../assets/images/tech-stacks/vue-js.webp";

// ── Backend Icons ───────────────────────────────────────────────────────────
import laravelIcon from "../assets/images/tech-stacks/laravel.webp";
import phpIcon from "../assets/images/tech-stacks/php.webp";
import supabaseIcon from "../assets/images/tech-stacks/supabase.webp";
import nodejsIcon from "../assets/images/tech-stacks/node-js.webp"; // 👈 Added Node.js

// ── Database Icons ──────────────────────────────────────────────────────────
import mysqlIcon from "../assets/images/tech-stacks/mysql.webp";
import postgresqlIcon from "../assets/images/tech-stacks/postgresql.webp";

// ── DevOps Icons ────────────────────────────────────────────────────────────
import gitIcon from "../assets/images/tech-stacks/git.webp";
import githubIcon from "../assets/images/tech-stacks/github.webp";

// ── Tool Icons ──────────────────────────────────────────────────────────────
import vscIcon from "../assets/images/tech-stacks/vsc.webp";
import figmaIcon from "../assets/images/tech-stacks/figma.webp";
import inertiajsIcon from "../assets/images/tech-stacks/inertiajs.webp";

// ── AI Tool Icons ───────────────────────────────────────────────────────────
import claudeIcon from "../assets/images/tech-stacks/claude.webp";
import deepseekIcon from "../assets/images/tech-stacks/deepseek.webp";
import geminiIcon from "../assets/images/tech-stacks/google-gemini.webp";

// ── Export Object ───────────────────────────────────────────────────────────
export const techIcons: Record<string, string> = {
  // Frontend
  react: reactIcon,
  typescript: typescriptIcon,
  tailwindcss: tailwindIcon,
  bootstrap: bootstrapIcon,
  gsap: gsapIcon,
  html: htmlIcon,
  css: cssIcon,
  javascript: jsIcon,
  alpinejs: alpineJSIcon,
  vue: vueIcon,

  // Backend
  laravel: laravelIcon,
  php: phpIcon,
  supabase: supabaseIcon,
  nodejs: nodejsIcon, // 👈 Added Node.js

  // Database
  mysql: mysqlIcon,
  postgresql: postgresqlIcon,

  // DevOps
  git: gitIcon,
  github: githubIcon,

  // Tools
  vsc: vscIcon,
  figma: figmaIcon,
  inertia: inertiajsIcon,

  // AI Tools
  claude: claudeIcon,
  deepseek: deepseekIcon,
  gemini: geminiIcon,
};