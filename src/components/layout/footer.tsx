export function Footer() {
  return (
    <footer className="w-full border-t border-tangent-deep mt-24 pt-12 pb-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-tangent-deep relative block clear-both">
      {/* Column 1: Metadata */}
      <div className="font-mono text-[10px] uppercase leading-relaxed">
        <p>SYSTEM STATUS: ONLINE // VOL. 1.0.4</p>
        <p>© 2026 TANGENT. ALL RIGHTS RESERVED.</p>
      </div>

      {/* Column 2: Navigation */}
      <div className="flex flex-col md:flex-row gap-6 md:justify-center text-[11px] font-mono font-bold pt-1">
        <a className="hover:underline underline-offset-4 cursor-pointer">DOCUMENTATION</a>
        <a className="hover:underline underline-offset-4 cursor-pointer">LICENSING TERMS</a>
        <a className="hover:underline underline-offset-4 cursor-pointer">ARCHIVE</a>
      </div>

      {/* Column 3: Branding */}
      <div className="md:text-right flex items-end md:justify-end font-mono font-black text-2xl tracking-tighter leading-none">
        <span>
          TANGENT ©2026
        </span>
      </div>
    </footer>
  );
}
