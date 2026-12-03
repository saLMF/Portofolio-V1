import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./pages/About";
import Work from "./components/Work";
import Stack from "./components/Stack";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      {/* Ambient liquid orbs behind glass surfaces for authentic iOS refraction */}
      <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden" aria-hidden>
        <div className="absolute -left-24 top-20 h-[28rem] w-[28rem] rounded-full bg-fog/10 blur-[120px]" />
        <div className="absolute right-[-6rem] top-[28%] h-[26rem] w-[26rem] rounded-full bg-flamingo/10 blur-[130px]" />
        <div className="absolute bottom-[-8rem] left-[28%] h-[30rem] w-[30rem] rounded-full bg-fog/[0.08] blur-[130px]" />
      </div>

      <Nav />
      <main>
        <Hero />
        <About />
        <Work />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
