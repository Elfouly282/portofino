import { ArrowRight, Download, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import photo from "/Images/ana.jpg";

const cv = "/CV/Abdelrahman%20Montaser%20CV.pdf";

const stats = [
  { value: "2+", label: "Years experience" },
  { value: "10+", label: "Published apps" },
  { value: "3", label: "App stores" },
];

const Hero = () => {
  return (
    <section id="home" className="relative scroll-mt-24 overflow-hidden bg-[#080b10] pt-28 pb-16 md:pt-32 md:pb-20">
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-[#3ecfc0]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-[#54c5f8]/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div className="order-1 mx-auto w-full max-w-[280px] sm:max-w-[320px] lg:order-2 lg:max-w-[360px]">
            <div className="relative pb-4">
              <div className="absolute -inset-5 rounded-[32px] bg-[#3ecfc0]/12 blur-2xl" />
              <div className="relative overflow-hidden rounded-[28px] border border-[#3ecfc0]/30 bg-[#10151d] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                <img
                  src={photo}
                  alt="Abdelrahman Montaser, Flutter and Node.js Developer"
                  className="block h-auto w-full object-contain"
                />
              </div>
              <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-[#3ecfc0]/30 bg-[#0c1218] px-3 py-1.5 text-xs font-semibold text-[#3ecfc0] shadow-lg">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#3ecfc0]" />
                Open to Flutter & Node.js roles
              </div>
            </div>
          </div>

          <div className="order-2 lg:order-1">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#d5dee8]">
              <MapPin size={12} className="text-[#3ecfc0]" />
              Egypt · Open to remote
            </div>

            <h1 className="max-w-xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white md:text-5xl lg:text-6xl">
              Abdelrahman Montaser
            </h1>

            <p className="mt-3 text-lg font-semibold text-[#3ecfc0] md:text-xl">
              Flutter Developer · Node.js Backend Developer
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#93a0ae] md:text-lg">
              I build production mobile apps for iOS, Android, and Huawei. With 2+ years of
              experience across e-commerce, booking, and education products, I focus on clean
              architecture, stable releases, and a polished user experience. I also build backend
              services with Node.js, Express.js, MongoDB, and JWT authentication.
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <div className="flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#3ecfc0] px-5 py-3 text-sm font-bold text-[#06221f] transition hover:bg-[#62ddd0]"
                >
                  View my projects
                  <ArrowRight size={16} />
                </a>
                <a
                  href={cv}
                  download="Abdelrahman Montaser CV.pdf"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#3ecfc0]/40"
                >
                  <Download size={16} />
                  Download CV
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-[#d5dee8] transition hover:bg-white/5"
                >
                  Contact me
                </a>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://www.linkedin.com/in/abdelrahman-montaser-839600280"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold text-[#d5dee8] transition hover:bg-white/5"
                >
                  <FaLinkedin />
                  LinkedIn
                </a>
                <a
                  href="https://github.com/Elfouly282"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold text-[#d5dee8] transition hover:bg-white/5"
                >
                  <FaGithub />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/8 bg-[#10151d] px-5 py-4"
            >
              <p className="text-2xl font-extrabold text-white">{item.value}</p>
              <p className="mt-1 text-sm text-[#93a0ae]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
