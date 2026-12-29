import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import photo from "/Images/ana.jpg";

const cv = "/CV/Abdelrahman%20Montaser%20CV.pdf";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/8 bg-[#080b10]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 md:px-6">
        <a href="#home" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src={photo}
            alt="Abdelrahman Montaser"
            className="h-10 w-10 rounded-full object-cover object-[50%_18%] ring-2 ring-[#3ecfc0]/35"
          />
          <div className="leading-tight">
            <p className="text-sm font-bold text-white">Abdelrahman Montaser</p>
            <p className="text-[11px] font-medium text-[#93a0ae]">Flutter & Node.js Developer</p>
          </div>
        </a>

        <nav className="hidden items-center gap-5 lg:flex">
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

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={cv}
            download="Abdelrahman Montaser CV.pdf"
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
          className="rounded-lg border border-white/10 p-2 text-white lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/8 px-5 py-4 lg:hidden">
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
              download="Abdelrahman Montaser CV.pdf"
              className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-[#3ecfc0]"
              onClick={() => setOpen(false)}
            >
              <Download size={14} />
              Download CV
            </a>
            <a
              href="#contact"
              className="inline-flex w-fit rounded-xl bg-[#3ecfc0] px-3 py-2 text-sm font-bold text-[#06221f]"
              onClick={() => setOpen(false)}
            >
              Hire me
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
