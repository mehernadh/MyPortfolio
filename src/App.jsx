import { useEffect, useRef, useState } from "react";
import { sections } from "./profile.js";
import Hero from "./Hero.jsx";
import {
  Experience,
  Skills,
  Certifications,
  Achievements,
  Community,
  Contact,
} from "./Sections.jsx";

function go(id) {
  const target = document.getElementById(id);
  if (!target) return;
  if (location.hash !== "#" + id) location.hash = id;
  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: "start" });
}
function Header() {
  const [panel, setPanel] = useState(null);
  const [active, setActive] = useState("home");
  const header = useRef(null),
    menu = useRef(null);
  const mobile = panel === "menu";
  function close() {
    setPanel(null);
    menu.current.focus({ preventScroll: true });
  }
  function jump(id) {
    setPanel(null);
    go(id);
  }
  useEffect(() => {
    const targets = sections.map((x) =>
      document.getElementById(x.toLowerCase()),
    );
    function track() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      header.current.style.setProperty(
        "--read",
        Math.max(0, Math.min(1, y / Math.max(max, 1))),
      );
      const edge = header.current.offsetHeight + 24;
      setActive(
        y >= max - 2
          ? "contact"
          : targets.filter((t) => t.getBoundingClientRect().top <= edge).pop()
              ?.id || "home",
      );
    }
    const size = new ResizeObserver(track);
    size.observe(document.body);
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    track();
    return () => {
      size.disconnect();
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, []);
  useEffect(() => {
    if (!panel) return;
    function dismiss(e) {
      if (!header.current.contains(e.target)) setPanel(null);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [panel]);
  return (
    <header
      ref={header}
      onKeyDown={(event) => {
        if (event.key === "Escape" && panel) close();
      }}
    >
      <button aria-label="Home" onClick={() => jump("home")} className="brand">
        KM<span>.</span>
      </button>
      <button
        className="menu"
        ref={menu}
        aria-controls="navigation"
        aria-expanded={mobile}
        onClick={() => setPanel(mobile ? null : "menu")}
      >
        {mobile ? "Close ×" : "Menu ☰"}
      </button>
      <nav
        aria-label="Portfolio"
        id="navigation"
        className={mobile ? "open" : ""}
      >
        {sections.slice(1, -1).map((name) => (
          <button
            key={name}
            aria-current={
              active === name.toLowerCase() ? "location" : undefined
            }
            onClick={() => jump(name.toLowerCase())}
          >
            {name}
          </button>
        ))}
      </nav>
      <button className="reach" onClick={() => jump("contact")}>
        Get in touch ↗
      </button>
    </header>
  );
}

export default function App() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const anchor = document.getElementById(location.hash.slice(1));
    anchor?.scrollIntoView({ behavior: "instant" });
  }, []);
  return (
    <div className={paused ? "portfolio paused" : "portfolio"}>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Header />
      <main id="content">
        <Hero go={go} paused={paused} toggle={() => setPaused((p) => !p)} />
        <Experience />
        <Skills />
        <Certifications />
        <Achievements />
        <Community />
        <Contact go={go} />
      </main>
    </div>
  );
}
