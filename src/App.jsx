import {Hero} from "./components/Hero";
import {About} from "./components/About";
import {Contact} from "./components/Contact";

export default function App() {
  return (
    <>
      <Hero />
      <About />
      <Contact />
      <footer className="site-footer">© {new Date().getFullYear()} — Parallax Demo</footer>
    </>
  );
}
