import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55 },
};

const Aboutme = () => {
  return (
    <section id="about" className="scroll-mt-24 bg-[#080b10] px-5 pt-4 pb-8 md:px-6">
      <motion.div
        {...fadeUp}
        className="mx-auto max-w-6xl rounded-2xl border border-white/8 bg-[#10151d] p-6 md:p-8"
      >
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#3ecfc0]">About</p>
        <h2 className="text-3xl font-extrabold text-white md:text-4xl">
          Production Flutter apps, built to last
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#93a0ae]">
          I am Abdelrahman Montaser, a Flutter Developer from Egypt with hands-on experience building
          and publishing mobile products. I have worked with agencies on e-commerce and service apps,
          taught Flutter to new developers, and I care about maintainable code, clear communication,
          and releases that stay stable after launch. I also work as a Node.js backend developer,
          building REST APIs with Express.js, MongoDB, and JWT authentication so products can ship
          end to end.
        </p>
      </motion.div>
    </section>
  );
};

export default Aboutme;
