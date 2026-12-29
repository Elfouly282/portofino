import { motion } from "framer-motion";
import { Download, ExternalLink } from "lucide-react";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import { SiHuawei } from "react-icons/si";
import rawaquh from "/Images/rawaquh.png";
import todoImage from "/Images/ons.png";
import islamic from "/Images/islamic.png";
import evalImage from "/Images/eval.png";
import melamine from "/Images/Melamine.png";
import fourdream from "/Images/4Dream.png";
import yalamatch from "/Images/yala-match.png";
import syntaxAcademy from "/Images/SA-MAIN.jpeg";
import responsiveImage from "/Images/baba app .png";
import kubaTours from "/Images/KUBA Tours Golden Memories App Promo.png";

const projects = [
  {
    id: 14,
    name: "KUBA Tours",
    tag: "Travel",
    description:
      "Tourism and travel booking platform built with Flutter and Node.js — explore packages, book trips and hotel stays, and discover tour experiences.",
    image: kubaTours,
    googlePlay: "https://play.google.com/store/apps/details?id=com.kuba.app",
    appStore: "https://apps.apple.com/us/app/kuba-tours/id6836252299",
  },
  {
    id: 11,
    name: "Rawaquh",
    tag: "Service",
    description:
      "Saudi booking app for beauty services, photography, wedding halls, barbershops, massage, and spa.",
    image: rawaquh,
    googlePlay: "https://play.google.com/store/apps/details?id=rawaquh.shop&hl=en",
    appStore: "https://apps.apple.com/eg/app/rawaquh-%D8%B1%D9%88%D8%A7%D9%82%D8%A9/id6798596626",
  },
  {
    id: 3,
    name: "BaBa App",
    tag: "Service",
    description:
      "Multi-service app for browsing, ordering, booking, delivery management, and real-time order tracking.",
    image: responsiveImage,
    huaweiAppStore: "https://appgallery.huawei.com/app/C117147745",
    appStore: "https://apps.apple.com/eg/app/baba-%D8%A8%D8%A7%D8%A8%D8%A7/id6756750299",
    googlePlay: "https://play.google.com/store/apps/details?id=app.superbaba",
  },
  {
    id: 7,
    name: "Eval Eltorky",
    tag: "E-commerce",
    description:
      "Rebuilt the brand’s mobile app from a legacy version into a modern Flutter shopping experience.",
    image: evalImage,
    googlePlay: "https://play.google.com/store/apps/details?id=com.evall",
    appStore:
      "https://apps.apple.com/eg/app/eval-eltorkey-%D8%A7%D9%8A%D9%81%D8%A7%D9%84-%D8%A7%D9%84%D8%AA%D8%B1%D9%83%D9%8A/id6444809492",
    downloads: "5K+",
  },
  {
    id: 1,
    name: "Islamic Brand",
    tag: "E-commerce",
    description:
      "Modest fashion shopping app with a clean catalog, product details, and a smooth checkout flow.",
    image: islamic,
    googlePlay: "https://play.google.com/store/apps/details?id=com.islamic.brand",
    huaweiAppStore: "https://appgallery.huawei.com/app/C117105149",
  },
  {
    id: 8,
    name: "Yala Match",
    tag: "Sports",
    description:
      "Football field booking platform with Flutter and Node.js, plus dashboards for players, field owners, and admins.",
    image: yalamatch,
    googlePlay: "https://play.google.com/store/apps/details?id=app.yalamatch",
    appStore: "https://apps.apple.com/eg/app/yalamatch/id6751447545",
    huaweiAppStore: "https://appgallery.huawei.com/app/C117202075",
    downloads: "100+",
  },
  {
    id: 12,
    name: "4Dream",
    tag: "E-commerce",
    description:
      "Home-fragrance and household care shopping app for an Egyptian consumer brand.",
    image: fourdream,
    googlePlay: "https://play.google.com/store/apps/details?id=com.FourDream",
    appStore: "https://apps.apple.com/eg/app/4dream/id6754845628",
  },
  {
    id: 13,
    name: "Melamine Elsherif",
    tag: "E-commerce",
    description:
      "Catalog and shopping app for a melamine kitchenware brand with 65+ years of manufacturing history.",
    image: melamine,
    googlePlay: "https://play.google.com/store/apps/details?id=com.melamine_elsherif",
    appStore: "https://apps.apple.com/eg/app/melamine-elsherif/id6746694839",
  },
  {
    id: 10,
    name: "Syntax Academy",
    tag: "EdTech",
    description:
      "Programming education platform with progress tracking, offline access, and a student dashboard.",
    image: syntaxAcademy,
    googlePlay: "https://play.google.com/store/apps/details?id=com.syntax.academy&hl=en",
    appStore: "https://apps.apple.com/us/app/syntax-academy/id6836142546",
  },
  {
    id: 5,
    name: "OnNextStay",
    tag: "Service",
    description:
      "Cleaning service app with admin, client, and cleaner roles for booking and managing home services.",
    image: todoImage,
  },
];

const isPublished = (project) =>
  Boolean(project.googlePlay || project.appStore || project.huaweiAppStore);

const StoreLink = ({ href, icon: Icon, label }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-[#d5dee8] transition hover:border-[#3ecfc0]/40 hover:text-white"
  >
    <Icon size={12} />
    {label}
    <ExternalLink size={11} />
  </a>
);

const Projects = () => {
  return (
    <section id="projects" className="scroll-mt-24 bg-[#080b10] py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#3ecfc0]">Work</p>
        <h2 className="mb-3 text-3xl font-extrabold text-white md:text-4xl">Projects</h2>
        <p className="mb-8 max-w-2xl text-sm leading-relaxed text-[#93a0ae] md:text-base">
          Production apps I designed, built, and published for real users.
        </p>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              className="flex flex-col overflow-hidden rounded-2xl border border-white/8 bg-[#10151d]"
            >
              <div className="relative flex h-56 items-center justify-center overflow-hidden bg-[#0b1016] p-3">
                <img
                  src={project.image}
                  alt={project.name}
                  className="max-h-full max-w-full object-contain"
                  loading="lazy"
                />
                <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-black/50 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  {project.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="mb-2 flex items-start justify-between gap-3">
                  <h2 className="text-base font-bold text-white">{project.name}</h2>
                  {project.downloads && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#3ecfc0]">
                      <Download size={12} />
                      {project.downloads}
                    </span>
                  )}
                </div>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-[#93a0ae]">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.googlePlay && (
                    <StoreLink href={project.googlePlay} icon={FaGooglePlay} label="Play" />
                  )}
                  {project.appStore && (
                    <StoreLink href={project.appStore} icon={FaApple} label="iOS" />
                  )}
                  {project.huaweiAppStore && (
                    <StoreLink href={project.huaweiAppStore} icon={SiHuawei} label="Huawei" />
                  )}
                  {!isPublished(project) && (
                    <span className="text-xs font-medium text-[#93a0ae]">Case study</span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
