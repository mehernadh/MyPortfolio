import { useEffect, useRef } from "react";
import { createGlobe } from "./globe.js";
function Globe({ paused, toggle }) {
  const canvas = useRef(null);
  const pausedRef = useRef(paused);
  const refresh = useRef(null);
  useEffect(() => {
    pausedRef.current = paused;
    refresh.current?.();
  }, [paused]);
  useEffect(() => {
    const visual = canvas.current;
    const draw = createGlobe(visual);
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false,
      elapsed = 0,
      last = 0,
      frame = 0;
    function run(now) {
      if (now - last >= 40) {
        elapsed += Math.min(0.08, (now - last) / 1000);
        last = now;
        draw(elapsed);
      }
      frame = requestAnimationFrame(run);
    }
    function update() {
      cancelAnimationFrame(frame);
      if (
        visible &&
        !document.hidden &&
        !preference.matches &&
        !pausedRef.current
      ) {
        last = performance.now();
        frame = requestAnimationFrame(run);
      }
    }
    refresh.current = update;
    draw(0);
    const observer = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      update();
    });
    observer.observe(visual);
    preference.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      preference.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      refresh.current = null;
    };
  }, []);
  return (
    <div className="art">
      <canvas
        ref={canvas}
        className="visual"
        width="820"
        height="820"
        aria-hidden="true"
      />
      <button
        className="motion"
        aria-label={paused ? "Play animation" : "Pause animation"}
        onClick={toggle}
      >
        <svg viewBox="0 0 18 18" aria-hidden="true">
          <path
            fill="currentColor"
            d={paused ? "M5 3L15 9 5 15Z" : "M4 3h3v12H4zM11 3h3v12h-3z"}
          />
        </svg>
      </button>
    </div>
  );
}
export default function Hero({ go, paused, toggle }) {
  return (
    <>
      <section id="home" tabIndex={-1} className="hero">
        <div className="intro">
          <div className="prompt" aria-hidden="true">
            <span>~/portfolio</span> <strong>❯</strong> whoami<i></i>
          </div>
          <h1>
            Karumuri
            <br />
            <em>Mehernadh</em>
            <span>.</span>
          </h1>
          <p className="role">
            Associate 2, Cyber Security <span>at RSM US LLP</span>
          </p>
          <p>
            I assess cyber risk, audit security controls and run penetration
            tests. I also lead The Hackers Meetup in Hyderabad and build CTF
            challenges.
          </p>
          <div className="actions">
            <button className="primary" onClick={() => go("experience")}>
              View experience ↓
            </button>
            <button onClick={() => go("community")}>Community work ↓</button>
          </div>
        </div>
        <Globe paused={paused} toggle={toggle} />
      </section>
      <div className="facts">
        <button onClick={() => go("certifications")}>
          <b>
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 9a6 6 0 1 1-12 0 6 6 0 0 1 12 0ZM8 14l-2 8 6-3 6 3-2-8" />
            </svg>
            6
          </b>
          Certifications
        </button>
        <button onClick={() => go("achievements")}>
          <b>
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15" />
            </svg>
            2
          </b>
          Publications co-authored
        </button>
        <button onClick={() => go("community")}>
          <b>
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 22V4Q9 1 13 4T21 4V14Q17 17 13 14T5 14" />
            </svg>
            40+
          </b>
          CTF challenges developed
        </button>
      </div>
    </>
  );
}
