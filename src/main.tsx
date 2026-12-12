import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import About, { Marquee } from "./components/About";
import Discover from "./components/Discover";
import Emergency from "./components/Emergency";
import Faq from "./components/Faq";
import Footer, { FinalCta } from "./components/Footer";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Navbar from "./components/Navbar";
import Providers from "./components/Providers";
import Services from "./components/Services";
import Trust from "./components/Trust";
import WhyChoose from "./components/WhyChoose";
import { FinderProvider } from "./lib/finder";
import { initMotion } from "./lib/motion";

function App() {
  return (
    <FinderProvider>
      <a
        href="#discover"
        className="sr-only z-[2000] rounded-full bg-navy-900 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to help finder
      </a>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <HowItWorks />
        <Discover />
        <WhyChoose />
        <Emergency />
        <Providers />
        <Trust />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </FinderProvider>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

initMotion();
