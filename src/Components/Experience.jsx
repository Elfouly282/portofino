import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5 },
};

const roles = [
  {
    title: "Flutter Developer & Node.js",
    company: "Strong Software",
    period: "Apr 2026 – Present",
    location: "Tanta, Egypt · On site",
    points: [
      "Building Flutter and Node.js products, including Dorra and Dorra Driver on Google Play.",
      "Delivering mobile apps with backend services for real operational workflows.",
    ],
  },
  {
    title: "Flutter Mentor",
    company: "Huma Volve",
    period: "Apr 2026 – Sep 2026",
    location: "Remote · Part time",
    points: [
      "Trained and mentored 20+ students on real-world Flutter projects.",
    ],
  },
  {
    title: "Flutter Developer",
    company: "Dokkan Agency",
    period: "Sep 2025 – Apr 2026",
    location: "Tanta, Egypt · On site",
    points: [
      "Developed and deployed 6+ production e-commerce apps on Google Play and the App Store.",
      "Shipped Bayoumi Store, Eval Eltorky, 4Dream, Al Sherif Melamine, Silver Pure, and Premium Mart.",
    ],
  },
  {
    title: "Flutter Developer",
    company: "Camp Coding",
    period: "May 2025 – Sep 2025",
    location: "Tanta, Egypt · On site",
    points: [
      "Built a multi-role service app supporting 3 user roles: On Next Stay.",
      "Delivered El Hagrasy maintenance products on Google Play.",
    ],
  },
  {
    title: "Flutter Instructor",
    company: "CORE Academy",
    period: "Nov 2024 – Jun 2025",
    location: "Tanta, Egypt · On site & remotely",
    points: [
      "Trained 15+ students in Flutter development and state management.",
      "Designed structured curricula covering 10+ core topics and led hands-on workshops.",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="scroll-mt-24 bg-[#080b10] py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <motion.div {...fadeUp} className="mb-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#3ecfc0]">Experience</p>
          <h2 className="text-3xl font-extrabold text-white md:text-4xl">Work that shipped to stores</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#93a0ae] md:text-base">
            Agency delivery, product engineering, backend work, and teaching — focused on apps people actually use.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="space-y-4">
            {roles.map((role) => (
              <motion.article
                key={`${role.company}-${role.period}`}
                {...fadeUp}
                className="rounded-2xl border border-white/8 bg-[#10151d] p-5 md:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="mb-2 inline-flex items-center gap-2 text-[#3ecfc0]">
                      <Briefcase size={16} />
                      <span className="text-xs font-bold uppercase tracking-wider">{role.company}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white">{role.title}</h3>
                    <p className="mt-1 text-sm text-[#93a0ae]">{role.location}</p>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-[#d5dee8]">
                    {role.period}
                  </span>
                </div>
                <ul className="mt-4 space-y-2">
                  {role.points.map((point) => (
                    <li key={point} className="flex gap-2 text-sm leading-relaxed text-[#93a0ae]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3ecfc0]" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>

          <motion.aside {...fadeUp} className="space-y-4">
            <div className="rounded-2xl border border-white/8 bg-[#10151d] p-5 md:p-6">
              <div className="mb-3 inline-flex items-center gap-2 text-[#3ecfc0]">
                <GraduationCap size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">Education</span>
              </div>
              <h3 className="text-lg font-bold text-white">Faculty of Computers and Information</h3>
              <p className="mt-1 text-sm text-[#93a0ae]">Tanta University · 2022 – 2026</p>
            </div>

            <div className="rounded-2xl border border-white/8 bg-[#10151d] p-5 md:p-6">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#3ecfc0]">Training</p>
              <ul className="space-y-3 text-sm text-[#93a0ae]">
                <li>
                  <p className="font-semibold text-white">Mobile App Developer Intern — ITI</p>
                  <p>120-hour program covering Flutter, Dart, and Firebase · 2025</p>
                </li>
                <li>
                  <p className="font-semibold text-white">Mobile App Developer Intern — NTI</p>
                  <p>Flutter and scalable app development · 2025</p>
                </li>
                <li>
                  <p className="font-semibold text-white">Grand Egyptian Museum Hackathon</p>
                  <p>Team software challenge · Cairo, 2024</p>
                </li>
              </ul>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};

export default Experience;
