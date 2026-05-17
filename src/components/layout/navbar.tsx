import Link from "next/link";

export function Navbar() {
  return (
    <nav className="w-full border-b border-tangent-deep py-4 flex items-center justify-between">
      {/* Logo — klik untuk kembali ke katalog */}
      <Link
        href="/"
        className="font-mono font-black text-lg tracking-tighter uppercase text-tangent-deep hover:text-tangent-accent transition-colors duration-150"
      >
        TANGENT<span className="text-tangent-accent">.</span>
      </Link>

      {/* Nav Links */}
      <div className="flex items-center gap-6 font-mono text-[11px] font-bold uppercase tracking-widest">
        <Link
          href="/"
          className="text-tangent-deep/60 hover:text-tangent-deep transition-colors duration-150"
        >
          ARCHIVE
        </Link>
        <Link
          href="/"
          className="text-tangent-deep/60 hover:text-tangent-deep transition-colors duration-150"
        >
          ABOUT
        </Link>
        <Link
          href="/"
          className="text-tangent-deep/60 hover:text-tangent-deep transition-colors duration-150"
        >
          SUBMIT ASSET
        </Link>
      </div>
    </nav>
  );
}
