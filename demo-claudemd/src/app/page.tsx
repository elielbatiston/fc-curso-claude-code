import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

const envAppName = process.env.NEXT_PUBLIC_APP_NAME;

if (!envAppName) {
  throw new Error(
    "Variável de ambiente obrigatória NEXT_PUBLIC_APP_NAME não definida. " +
      "Copie .env.example para .env.local e preencha o valor.",
  );
}

const appName: string = envAppName;

export default function Home() {
  return (
    <div className="relative isolate flex min-h-screen flex-col overflow-hidden bg-slate-950 text-white">
      {/* Background futurista */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="animate-glow absolute -top-32 -left-32 h-96 w-96 rounded-full bg-fuchsia-600/40 blur-3xl" />
        <div className="animate-glow absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-cyan-500/30 blur-3xl [animation-delay:-3s]" />
        <div className="animate-glow absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-violet-600/30 blur-3xl [animation-delay:-6s]" />
      </div>

      <Header appName={appName} />

      <main className="flex flex-1 flex-col items-center justify-center gap-8 p-8 text-center">
        <h1 className="bg-linear-to-r from-cyan-300 via-violet-300 to-fuchsia-400 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent drop-shadow-[0_0_25px_rgba(168,85,247,0.45)] sm:text-7xl">
          Hello from Claude Code
        </h1>
        <p className="rounded-full border border-cyan-400/40 bg-white/5 px-6 py-2 font-mono text-lg text-cyan-100 shadow-[0_0_25px_rgba(34,211,238,0.25)] backdrop-blur">
          {appName}
        </p>
      </main>

      <Footer />
    </div>
  );
}
