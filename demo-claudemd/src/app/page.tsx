const appName = process.env.NEXT_PUBLIC_APP_NAME;

if (!appName) {
  throw new Error(
    "Variável de ambiente obrigatória NEXT_PUBLIC_APP_NAME não definida. " +
      "Copie .env.example para .env.local e preencha o valor.",
  );
}

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-gradient-to-br from-fuchsia-500 via-orange-400 to-cyan-400 p-8 text-center">
      <h1 className="bg-gradient-to-r from-yellow-200 via-white to-lime-200 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent drop-shadow-lg sm:text-7xl">
        Hello from Claude Code
      </h1>
      <p className="rounded-full bg-white/20 px-6 py-2 text-lg font-semibold text-white shadow-lg backdrop-blur">
        {appName}
      </p>
    </main>
  );
}
