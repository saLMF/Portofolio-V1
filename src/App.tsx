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
