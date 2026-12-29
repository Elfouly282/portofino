import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="border-t border-white/8 bg-[#080b10] px-5 py-8 md:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
        <p className="text-sm text-[#93a0ae]">
          © 2026 Abdelrahman Montaser · Flutter & Node.js Developer
        </p>
        <div className="flex items-center gap-4">
          {[
            {
              href: "https://www.linkedin.com/in/abdelrahman-montaser-839600280",
              icon: FaLinkedin,
              label: "LinkedIn",
            },
            { href: "https://github.com/Elfouly282", icon: FaGithub, label: "GitHub" },
            { href: "https://wa.me/201275835070", icon: FaWhatsapp, label: "WhatsApp" },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-lg text-[#93a0ae] transition hover:text-[#3ecfc0]"
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
