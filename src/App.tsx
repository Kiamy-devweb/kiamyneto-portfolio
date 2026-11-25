
import { lazy, Suspense } from "react";
import "./style.css";

import Navbar from "./components/Navbar";
import Home from "./sections/Home";
import Footer from "./components/Footer";

const About = lazy(() => import("./sections/About"));
const Skills = lazy(() => import("./sections/Skills"));
const Projects = lazy(() => import("./sections/Projects"));
const Contact = lazy(() => import("./sections/Contact"));

const NetoStore = lazy(() => import("./sections/NetoStore"));
const NOS = lazy(() => import("./sections/NOS"));

function App() {
  const path = window.location.pathname.replace(/\/+$/, "");

  if (path === "/projects/netostore") {
    return (
      <Suspense fallback={null}>
        <NetoStore />
      </Suspense>
    );
  }

  if (path === "/projects/nos") {
    return (
      <Suspense fallback={null}>
        <NOS />
      </Suspense>
    );
  }

  return (
    <>
      <Navbar />

      <main>
        <Home />

        <Suspense fallback={null}>
          <About />
          <Skills />
          <Projects />
          <Contact />
        </Suspense>
      </main>

      <Footer />
    </>
  );
}

export default App;
