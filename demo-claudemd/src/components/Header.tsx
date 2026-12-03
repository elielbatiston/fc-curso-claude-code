type HeaderProps = {
  appName: string;
};

export function Header({ appName }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-cyan-400/20 bg-slate-950/60 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <span className="bg-linear-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-xl font-bold tracking-wide text-transparent">
          {appName}
        </span>
        <button
          type="button"
          className="rounded-full border border-cyan-400/70 px-5 py-2 text-sm font-semibold text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.35)] transition hover:bg-cyan-400 hover:text-slate-950 hover:shadow-[0_0_30px_rgba(34,211,238,0.7)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
        >
          Login
        </button>
      </div>
    </header>
  );
}
