import { motion } from "framer-motion";
import { Send } from "lucide-react";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhone,
  FaTelegram,
  FaWhatsapp,
} from "react-icons/fa";

const socials = [
  {
    href: "https://www.linkedin.com/in/abdelrahman-montaser-839600280",
    icon: FaLinkedin,
    label: "LinkedIn",
  },
  {
    href: "https://github.com/Elfouly282",
    icon: FaGithub,
    label: "GitHub",
  },
  {
    href: "https://wa.me/201275835070",
    icon: FaWhatsapp,
    label: "WhatsApp",
  },
  {
    href: "https://t.me/+201275835070",
    icon: FaTelegram,
    label: "Telegram",
  },
];

const Contact = () => {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-white/6 bg-[#0c1016] py-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        className="mx-auto max-w-6xl px-5 md:px-6"
      >
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#3ecfc0]">Contact</p>
        <h2 className="text-3xl font-extrabold text-white md:text-4xl">Let’s talk about a Flutter or Node.js role</h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#93a0ae]">
          Open to Flutter and Node.js opportunities, remote work, and product collaborations. I usually reply quickly.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="space-y-3">
            <a
              href="mailto:abdelrahmanelfouly366@gmail.com"
              className="flex items-center gap-4 rounded-2xl border border-white/8 bg-[#10151d] p-5 transition hover:border-[#3ecfc0]/30"
            >
              <div className="rounded-xl bg-[#3ecfc0]/10 p-3 text-[#3ecfc0]">
                <FaEnvelope />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#93a0ae]">Email</p>
                <p className="text-sm text-white">abdelrahmanelfouly366@gmail.com</p>
              </div>
            </a>

            <a
              href="tel:+201275835070"
              className="flex items-center gap-4 rounded-2xl border border-white/8 bg-[#10151d] p-5 transition hover:border-[#3ecfc0]/30"
            >
              <div className="rounded-xl bg-[#3ecfc0]/10 p-3 text-[#3ecfc0]">
                <FaPhone />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#93a0ae]">Phone</p>
                <p className="text-sm text-white">+20 127 583 5070</p>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-white/8 bg-[#10151d] p-5">
              <div className="rounded-xl bg-[#3ecfc0]/10 p-3 text-[#3ecfc0]">
                <FaMapMarkerAlt />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#93a0ae]">Location</p>
                <p className="text-sm text-white">Egypt · Open to remote</p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/8 bg-[#10151d] p-5">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#93a0ae]">
                Profiles
              </p>
              <div className="flex flex-wrap gap-2">
                {socials.map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-sm font-semibold text-[#d5dee8] transition hover:border-[#3ecfc0]/40 hover:text-white"
                  >
                    <Icon />
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form
            action="https://formspree.io/f/xzdjeqdz"
            method="POST"
            className="space-y-4 rounded-2xl border border-white/8 bg-[#10151d] p-6"
          >
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#d5dee8]">Name</label>
              <input
                type="text"
                name="name"
                required
                placeholder="Your name"
                className="w-full rounded-xl border border-white/10 bg-white/4 px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#6d7b8a] focus:border-[#3ecfc0]/50"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#d5dee8]">Email</label>
              <input
                type="email"
                name="_replyto"
                required
                placeholder="your@email.com"
                className="w-full rounded-xl border border-white/10 bg-white/4 px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#6d7b8a] focus:border-[#3ecfc0]/50"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-[#d5dee8]">Message</label>
              <textarea
                name="message"
                required
                rows="5"
                placeholder="Tell me about the role or project..."
                className="w-full resize-none rounded-xl border border-white/10 bg-white/4 px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#6d7b8a] focus:border-[#3ecfc0]/50"
              />
            </div>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#3ecfc0] py-3 text-sm font-bold text-[#06221f] transition hover:bg-[#62ddd0]"
            >
              <Send size={16} />
              Send message
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
