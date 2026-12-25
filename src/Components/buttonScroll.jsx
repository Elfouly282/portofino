import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-40 rounded-full bg-[#3ecfc0] p-3 text-[#06221f] shadow-lg transition hover:bg-[#62ddd0]"
      aria-label="Scroll to top"
    >
      <FaArrowUp className="h-4 w-4" />
    </button>
  );
};

export default ScrollToTop;
