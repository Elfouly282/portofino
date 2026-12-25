import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import myLogo from "/Images/my-logo.png";

const cv = "/CV/Abdelrahman%20Montaser%20Flutter%20CV.pdf";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/8 bg-[#080b10]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-6">
        <a href="#home" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src={myLogo} alt="Abdelrahman Montaser" className="h-9 w-9 rounded-lg object-cover" />
          <div className="leading-tight">
            <p className="text-sm font-bold text-white">Abdelrahman Montaser</p>
            <p className="text-[11px] font-medium text-[#93a0ae]">Flutter Developer</p>
          </div>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#93a0ae] transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={cv}
            download
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-white transition hover:border-[#3ecfc0]/40"
          >
            <Download size={14} />
            CV
          </a>
          <a
            href="#contact"
            className="rounded-xl bg-[#3ecfc0] px-3 py-2 text-sm font-bold text-[#06221f] transition hover:bg-[#62ddd0]"
          >
            Hire me
          </a>
        </div>

        <button
          type="button"
          className="rounded-lg border border-white/10 p-2 text-white md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/8 px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#d5dee8]"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={cv}
              download
              className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-[#3ecfc0]"
              onClick={() => setOpen(false)}
            >
              <Download size={14} />
              Download CV
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
