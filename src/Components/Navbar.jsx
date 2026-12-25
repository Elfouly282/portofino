import { motion } from "framer-motion";
import { ArrowRight, Download, Layers, MapPin, Smartphone, Store, Users } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import photo from "/Images/ana.jpg";

const cv = "/CV/Abdelrahman%20Montaser%20Flutter%20CV.pdf";

const highlights = [
  {
    icon: Store,
    title: "Store-ready apps",
    text: "Published products on Google Play, App Store, and Huawei AppGallery.",
  },
  {
    icon: Layers,
    title: "Clean Architecture",
    text: "Maintainable Flutter codebases with BLoC / Cubit and clear layers.",
  },
  {
    icon: Smartphone,
    title: "Product delivery",
    text: "E-commerce, booking, and education apps built for real users.",
  },
  {
    icon: Users,
    title: "Team & mentoring",
    text: "Worked with agencies and currently mentoring Flutter developers.",
  },
];

const Hero = () => {
  return (
    <section id="home" className="relative scroll-mt-24 overflow-hidden bg-[#080b10] pt-28 pb-16 md:pt-32 md:pb-20">
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-[#3ecfc0]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-[#54c5f8]/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#3ecfc0]/25 bg-[#3ecfc0]/10 px-3 py-1.5 text-xs font-semibold text-[#3ecfc0]"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#3ecfc0]" />
              Open to Flutter roles
              <span className="text-white/20">·</span>
              <MapPin size={12} />
              Egypt
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="max-w-xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white md:text-6xl"
            >
              Abdelrahman Montaser
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-3 text-lg font-semibold text-[#3ecfc0] md:text-xl"
            >
              Mid-Level Flutter Developer
            </motion.p>

            <motion.div
              id="about"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14 }}
              className="mt-6 scroll-mt-28"
            >
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#3ecfc0]">About</p>
              <p className="max-w-xl text-base leading-relaxed text-[#93a0ae] md:text-lg">
                I am Abdelrahman Montaser, a Mid-Level Flutter Developer with 2+ years of experience
                building production mobile applications for iOS, Android, and Huawei. I have contributed
                to educational platforms, service apps, and e-commerce products, and I care about clean
                code, stable releases, and a smooth user experience.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 }}
              className="mt-8 flex flex-col gap-3"
            >
              <div className="flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#3ecfc0] px-5 py-3 text-sm font-bold text-[#06221f] transition hover:bg-[#62ddd0]"
                >
                  View my projects
                  <ArrowRight size={16} />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#3ecfc0]/40"
                >
                  Send a message
                </a>
                <a
                  href={cv}
                  download
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-[#d5dee8] transition hover:bg-white/5"
                >
                  <Download size={16} />
                  Download CV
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
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="mx-auto w-full max-w-sm"
          >
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#10151d] shadow-2xl shadow-black/30">
              <img
                src={photo}
                alt="Abdelrahman Montaser"
                className="block h-auto w-full object-contain"
              />
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22 + index * 0.05 }}
              className="rounded-2xl border border-white/8 bg-[#10151d] p-5"
            >
              <item.icon className="mb-4 text-[#3ecfc0]" size={20} />
              <h3 className="text-sm font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#93a0ae]">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
