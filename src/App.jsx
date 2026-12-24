import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { TooltipProvider } from "@/components/ui/tooltip";
import Nav from "@/components/Nav.jsx";
import Footer from "@/components/Footer.jsx";
import Home from "@/pages/Home.jsx";
import Experience from "@/pages/Experience.jsx";
import About from "@/pages/About.jsx";
import Projects from "@/pages/Projects.jsx";
import Contact from "@/pages/Contact.jsx";

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo({ top: 0, behavior: "instant" })}>
      <motion.div
        key={location.pathname}
        className="flex-1"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <HashRouter>
      <MotionConfig reducedMotion="user">
        <TooltipProvider>
          <div className="flex min-h-svh flex-col overflow-x-clip">
            <Nav />
            <AnimatedRoutes />
            <Footer />
          </div>
        </TooltipProvider>
      </MotionConfig>
    </HashRouter>
  );
}
