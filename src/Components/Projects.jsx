/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import { SiGoogledrive } from "react-icons/si";
import { ExternalLink, Download, Smartphone, Server } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import appStoreIcon from "/Images/App Store.svg";
import googlePlayIcon from "/Images/Google Play.svg";
import huaweiIcon from "/Images/AppGallery.svg";
import bmiImage from "/Images/bmi.png";
import quizImage from "/Images/core-academy.jpg";
import todoImage from "/Images/ons.png";
import bayoumi from "/Images/bayoumi.png";
import islamic from "/Images/islamic.png";
import evalImage from "/Images/eval.png";
import coffe from "/Images/coffe-town.png";
import melamine from "/Images/Melamine.png";
import fourdream from "/Images/4Dream.png";
import yalamatch from "/Images/yala-match.png";
import syntaxAcademy from "/Images/syntax-academy.jpeg";
import rawaquh from "/Images/rawaquh.png";
import responsiveImage from "/Images/baba app .png";

const Projects = () => {
  const [activeTab, setActiveTab] = useState("mobile");

  const mobileProjects = [
    {
      id: 11,
      name: "Rawaquh",
      tag: "Service",
      description:
        "Saudi app for booking beauty services, photography, wedding halls, barbershops, massage, and spa. A seamless platform connecting users with top-rated service providers.",
      image: rawaquh,
      googlePlay: "https://play.google.com/store/apps/details?id=rawaquh.shop&hl=en",
      appStore: "https://apps.apple.com/eg/app/rawaquh-%D8%B1%D9%88%D8%A7%D9%82%D8%A9/id6798596626",
    },
    {
      id: 3,
      name: "BaBa App",
      tag: "Service",
      description:
        "A multi-service app connecting users with vendors for browsing, ordering, and booking. Features delivery management and real-time order tracking.",
      image: responsiveImage,
      huaweiAppStore: "https://appgallery.huawei.com/app/C117147745",
      appStore: "https://apps.apple.com/eg/app/baba-%D8%A8%D8%A7%D8%A8%D8%A7/id6756750299",
      googlePlay: "https://play.google.com/store/apps/details?id=app.superbaba",
    },
    {
      id: 1,
      name: "Islamic Brand",
      tag: "E-commerce",
      description:
        "Islamic Brand is a modern mobile application designed to provide a seamless shopping experience for modest fashion. The app allows users to explore a wide range of high-quality Islamic clothing with elegant and contemporary designs suitable for everyday wear and special occasions.",
      image: islamic,
      googlePlay: "https://play.google.com/store/apps/details?id=com.islamic.brand",
      huaweiAppStore: "https://appgallery.huawei.com/app/C117105149",
    },
    {
      id: 10,
      name: "Syntax Academy",
      tag: "EdTech",
      description:
        "Educational platform for programming courses with progress tracking, offline access, and a full desktop dashboard for students to manage courses and learning.",
      image: syntaxAcademy,
      googlePlay: "https://play.google.com/store/apps/details?id=com.syntax.academy&hl=en",
    },
    {
      id: 5,
      name: "OnNextStay",
      tag: "Service",
      description:
        "Developed On Next Stay, a cleaning service app with separate roles for admin, clients, and cleaners, enabling easy booking and management of home/villa cleaning services.",
      image: todoImage,
    },
    {
      id: 6,
      name: "Bayoumi Store",
      tag: "E-commerce",
      description:
        "E-commerce mobile app for household appliances & electronics, providing product browsing, cart management, and online ordering with a smooth user experience.",
      image: bayoumi,
      googlePlay: "https://play.google.com/store/apps/details?id=com.bayoumy",
      appStore:
        "https://apps.apple.com/eg/app/bayoumi-gallery-%D8%AC%D8%A7%D9%84%D9%8A%D8%B1%D9%8A-%D8%A8%D9%8A%D9%88%D9%85%D9%8A/id6471124378",
      downloads: "1K+",
    },
    {
      id: 7,
      name: "Eval Eltorky",
      tag: "E-commerce",
      description:
        "Eval El Torkey is a household products brand specializing in high-quality melamine and homeware items. I rebuilt their mobile application from scratch, replacing an older legacy version with a modern, scalable Flutter app.",
      image: evalImage,
      googlePlay: "https://play.google.com/store/apps/details?id=com.evall",
      appStore:
        "https://apps.apple.com/eg/app/eval-eltorkey-%D8%A7%D9%8A%D9%81%D8%A7%D9%84-%D8%A7%D9%84%D8%AA%D8%B1%D9%83%D9%8A/id6444809492",
      downloads: "5K+",
    },
    {
      id: 8,
      name: "Yala Match",
      tag: "Sports",
      description:
        "Yala Match is a football match booking app that allows users to easily find and book football fields in various cities. The app features separate dashboards for field owners and admins, enabling efficient management of bookings and monitoring of activities.",
      image: yalamatch,
      googlePlay: "https://play.google.com/store/apps/details?id=app.yalamatch",
      appStore: "https://apps.apple.com/eg/app/yalamatch/id6751447545",
      huaweiAppStore: "https://appgallery.huawei.com/app/C117202075",
      downloads: "100+",
    },
    {
      id: 9,
      name: "Coffe Town",
      tag: "E-commerce",
      description:
        "A coffee-themed e-commerce mobile app for browsing and ordering products with a smooth and elegant user experience.",
      image: coffe,
    },
    {
      id: 12,
      name: "4Dream",
      tag: "E-commerce",
      description:
        "An Egyptian home-fragrance & household care brand — covering air fresheners, incense, floor & surface cleaners, shower gel, shampoo, and body splash.",
      image: fourdream,
      googlePlay: "https://play.google.com/store/apps/details?id=com.FourDream",
      appStore: "https://apps.apple.com/eg/app/4dream/id6754845628",
    },
    {
      id: 13,
      name: "Melamine Elsherif",
      tag: "E-commerce",
      description:
        "Al Sherif Melamine is a mobile application designed to showcase the company's products and brand history. The app allows users to explore a wide range of high-quality melamine kitchenware with modern designs, reflecting over 65 years of manufacturing experience.",
      image: melamine,
      googlePlay: "https://play.google.com/store/apps/details?id=com.melamine_elsherif",
      appStore: "https://apps.apple.com/eg/app/melamine-elsherif/id6746694839",
    },
    {
      id: 2,
      name: "CoreAcademy",
      tag: "EdTech",
      description:
        "An educational platform for a programming academy offering multiple courses, with separate interfaces for students and teachers.",
      image: quizImage,
      googlePlay: "https://play.google.com/store/apps/details?id=com.core.academy.student",
      appStore: "https://apps.apple.com/eg/app/core-academy-student/id6747823762",
    },
  ];

  const backendProjects = [
    // Coming soon — backend projects will be added here
  ];

  const tagColors = {
    Sports: "text-green-400 bg-green-500/10 border-green-500/20",
    EdTech: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    "In Progress": "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",
    Content: "text-pink-400 bg-pink-500/10 border-pink-500/20",
    Service: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
    "E-commerce": "text-violet-400 bg-violet-500/10 border-violet-500/20",
    API: "text-orange-400 bg-orange-500/10 border-orange-500/20",
    Backend: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  };

  const activeProjects = activeTab === "mobile" ? mobileProjects : backendProjects;

  return (
    <section className="py-20 px-6 bg-[#050508]" id="projects">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.7, delay: 0.1 }}
      >
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold rounded-full uppercase tracking-widest">
              Portfolio
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-center mb-8">
            <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-purple-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          {/* Switch / Tabs */}
          <div className="flex justify-center mb-12">
            <div className="flex items-center gap-1 p-1 bg-white/[0.04] border border-white/[0.08] rounded-2xl">
              <button
                onClick={() => setActiveTab("mobile")}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${activeTab === "mobile"
                    ? "bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-lg shadow-violet-500/20"
                    : "text-gray-500 hover:text-gray-300"
                  }`}
              >
                <Smartphone size={15} />
                Mobile
              </button>
              <button
                onClick={() => setActiveTab("backend")}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${activeTab === "backend"
                    ? "bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-lg shadow-violet-500/20"
                    : "text-gray-500 hover:text-gray-300"
                  }`}
              >
                <Server size={15} />
                Backend
              </button>
            </div>
          </div>

          {/* Projects Grid */}
          <AnimatePresence mode="wait">
            {activeProjects.length > 0 ? (
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {activeProjects.map((project, i) => (
                  <motion.div
                    key={project.id}
                    className="group bg-[#0d0d18] border border-white/[0.06] rounded-2xl overflow-hidden hover:border-violet-500/25 hover:shadow-xl hover:shadow-violet-500/5 transition-all duration-300 flex flex-col"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                  >
                    {/* Image */}
                    <div className="relative overflow-hidden bg-[#07070f] h-56">
                      <img
                        src={project.image}
                        alt={project.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      {project.tag && (
                        <span
                          className={`absolute top-3 right-3 text-xs font-semibold px-2.5 py-0.5 rounded-full border backdrop-blur-sm ${tagColors[project.tag] || "text-gray-400 bg-black/50 border-white/10"
                            }`}
                        >
                          {project.tag}
                        </span>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="text-white text-base font-bold mb-2">{project.name}</h3>
                      {project.downloads && (
                        <div className="inline-flex items-center gap-1.5 text-xs text-emerald-400 mb-3">
                          <Download size={12} />
                          <span className="font-semibold">{project.downloads}</span>
                          <span className="text-gray-500">downloads</span>
                        </div>
                      )}
                      <p className="text-gray-500 text-sm leading-relaxed mb-5 flex-1">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mt-auto">
                        {project.googlePlay && (
                          <a
                            href={project.googlePlay}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block transition-transform duration-200 hover:scale-105"
                          >
                            <img src={googlePlayIcon} alt="Google Play" className="w-32 h-10" />
                          </a>
                        )}
                        {project.appStore && (
                          <a
                            href={project.appStore}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block transition-transform duration-200 hover:scale-105"
                          >
                            <img src={appStoreIcon} alt="App Store" className="w-28 h-10" />
                          </a>
                        )}
                        {project.huaweiAppStore && (
                          <a
                            href={project.huaweiAppStore}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block transition-transform duration-200 hover:scale-105"
                          >
                            <img src={huaweiIcon} alt="Huawei Store" className="w-32 h-10" />
                          </a>
                        )}
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 text-gray-300 rounded-lg hover:bg-violet-500/10 hover:border-violet-500/30 hover:text-violet-400 transition-all duration-200 text-xs font-medium"
                          >
                            GitHub
                          </a>
                        )}
                        {project.drive && (
                          <a
                            href={project.drive}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 text-gray-300 rounded-lg hover:bg-blue-500/10 hover:border-blue-500/30 hover:text-blue-400 transition-all duration-200 text-xs font-medium"
                          >
                            <SiGoogledrive className="text-xs" />
                            Drive
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col items-center justify-center py-24 gap-5"
              >
                <div className="p-5 bg-white/[0.03] border border-white/[0.06] rounded-2xl">
                  <Server size={36} className="text-gray-600" />
                </div>
                <p className="text-gray-500 text-sm">Backend projects coming soon...</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
