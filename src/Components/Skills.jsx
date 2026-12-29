import { motion } from "framer-motion";
import dartIcon from "/Images/dart-icon.svg";
import flutterIcon from "/Images/flutter-icon.svg";
import blocIcon from "/Images/bloc-icon.svg";
import supabase from "/Images/supabase.jpg";
import { SiFirebase } from "react-icons/si";
import { MdApi } from "react-icons/md";
import { FaGithub, FaNodeJs } from "react-icons/fa";

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55 },
};

const skillGroups = [
  {
    title: "Mobile",
    items: [
      { name: "Flutter", icon: flutterIcon },
      { name: "Dart", icon: dartIcon },
      { name: "BLoC / Cubit", icon: blocIcon },
      { name: "Clean Architecture" },
    ],
  },
  {
    title: "Backend & APIs",
    items: [
      { name: "Firebase", icon: "firebase" },
      { name: "Supabase", icon: supabase },
      { name: "REST APIs", icon: "api" },
      { name: "Node.js", icon: "node" },
      { name: "Express.js" },
      { name: "MongoDB" },
      { name: "JWT authentication" },
    ],
  },
  {
    title: "Delivery",
    items: [
      { name: "Git / GitHub", icon: "github" },
      { name: "App Store publishing" },
      { name: "Play Console" },
      { name: "Payment integration" },
    ],
  },
];

const SkillIcon = ({ icon }) => {
  if (!icon) return null;
  if (icon === "firebase") return <SiFirebase className="text-yellow-400" />;
  if (icon === "api") return <MdApi className="text-[#3ecfc0]" />;
  if (icon === "node") return <FaNodeJs className="text-green-500" />;
  if (icon === "github") return <FaGithub className="text-white" />;
  return <img src={icon} alt="" className="h-4 w-4 rounded-sm object-cover" />;
};

const Skills = () => {
  return (
    <section id="skills" className="scroll-mt-24 bg-[#080b10] px-5 py-20 md:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div {...fadeUp} className="mb-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#3ecfc0]">Skills</p>
          <h2 className="text-3xl font-extrabold text-white md:text-4xl">Tech I use in production</h2>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-3">
          {skillGroups.map((group) => (
            <motion.div
              key={group.title}
              {...fadeUp}
              className="rounded-2xl border border-white/8 bg-[#10151d] p-5"
            >
              <h3 className="mb-4 text-sm font-bold text-white">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/4 px-3 py-1.5 text-sm text-[#d5dee8]"
                  >
                    <SkillIcon icon={skill.icon} />
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
