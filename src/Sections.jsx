import { skills, certs } from "./profile.js";
import officeImage from "./assets/office.svg";
import medalImage from "./assets/medal.svg";
import publicationImage from "./assets/publication.svg";
import journalImage from "./assets/journal.svg";
import hyderabadImage from "./assets/hyderabad.svg";
export function Experience() {
  return (
    <section className="work" id="experience" tabIndex={-1}>
      <h2>Experience</h2>
      <div className="career" role="group" aria-label="Roles at RSM US LLP">
        <div className="company">
          <div>
            <small>Current employer</small>
            <h3>RSM US LLP</h3>
          </div>
          <img className="office" src={officeImage} alt="" />
        </div>
        <div className="line">
          <article>
            <div className="pin">
              <svg
                aria-hidden="true"
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2l3 2 3.6.4.8 3.5L22 11l-1.7 3.2-.3 3.6-3.5 1L14 22l-3.5-1.3-3.6.2-1.5-3.3L2 15.7l.6-3.8L2 8.5l3.2-2L7 3.1l3.1.2ZM7.6 11.7l3 3 5.8-6" />
              </svg>
            </div>
            <div>
              <small>Current role</small>
              <h4>Associate 2, Cyber Security</h4>
            </div>
            <div className="when">1 August 2026 – Present</div>
          </article>
          <div className="step">Promoted from Associate 1</div>
          <article>
            <div className="pin">
              <svg
                aria-hidden="true"
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 6V4q0-1 1-1h4q1 0 1 1v2M4 6h16q2 0 2 2v11q0 2-2 2H4q-2 0-2-2V8q0-2 2-2ZM2 11q10 5 20 0M12 12v4" />
              </svg>
            </div>
            <div>
              <small>Previous role</small>
              <h4>Associate 1, Cyber Security</h4>
            </div>
            <div className="when">1 July 2024 – 31 July 2026</div>
          </article>
        </div>
      </div>
    </section>
  );
}
export function Skills() {
  return (
    <section id="skills" tabIndex={-1}>
      <h2>Skills</h2>
      {skills.map(({ title, color, icon, items }) => (
        <details key={title} style={{ "--mark": color }}>
          <summary>
            <svg
              aria-hidden="true"
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={icon} />
            </svg>
            {title}
          </summary>
          <ul>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </details>
      ))}
    </section>
  );
}
export function Certifications() {
  return (
    <section id="certifications" tabIndex={-1} className="credentials">
      <h2>Certifications</h2>
      <div className="certs">
        {certs.map(({ title, issuer, color, icon, link }) => (
          <div key={title} style={{ "--tone": color }}>
            <svg
              aria-hidden="true"
              viewBox="0 0 64 72"
              fill="none"
              className="emblem"
            >
              <path
                d="M32 2L61 18.5V53L32 70 3 53V18.5Z"
                stroke="currentColor"
                fill="currentColor"
                fillOpacity=".065"
              />
              <path
                d="M32 2L61 18.5 56 22 32 8 8 22 3 18.5ZM3 53L8 50 32 64 56 50 61 53 32 70Z"
                fill="currentColor"
                opacity=".45"
              />
              <path
                d="M32 8L56 22V50L32 64 8 50V22Z"
                stroke="currentColor"
                opacity=".5"
              />
              <path
                d="M32 13l2 2-2 2-2-2ZM32 55l2 2-2 2-2-2Z"
                fill="currentColor"
              />
              <path
                d={icon}
                transform="translate(16.4 20.4) scale(1.3)"
                stroke="currentColor"
                strokeWidth="1.65"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </svg>
            <small>{issuer}</small>
            <h3>{title}</h3>
            {link && (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={"View credential for " + title}
              >
                View credential ↗
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
export function Achievements() {
  return (
    <section id="achievements" tabIndex={-1} className="awards">
      <h2>Achievements</h2>
      <div className="prize">
        <div className="medal" aria-hidden="true">
          <img src={medalImage} alt="" />
        </div>
        <div className="result">
          <small>Runner-up</small>
          <h3>Guardians of the Grid Hackathon</h3>
          <p>
            <strong>Project</strong> &nbsp; AI-Powered Web Application
            Vulnerability Scanner
          </p>
          <div className="hosted">
            Hosted by the University of San Diego and GradRight
          </div>
        </div>
      </div>
      <h3 className="research">Research publications</h3>
      <div className="pub">
        <div className="jacket" aria-hidden="true">
          <img src={publicationImage} alt="" />
        </div>
        <div>
          <small>
            Springer LNNS <span>· Author</span>
          </small>
          <h3>
            A Security Framework for the Detection of Targeted Attacks Using
            Honeypot
          </h3>
        </div>
      </div>
      <div className="pub">
        <div className="jacket" aria-hidden="true">
          <img src={journalImage} alt="" />
        </div>
        <div>
          <small>
            JATIT <span>· Author</span>
          </small>
          <h3>
            Risk Assessment Threat Modelling Using an Integrated Framework to
            Enhance Security
          </h3>
        </div>
      </div>
    </section>
  );
}
export function Community() {
  return (
    <section id="community" tabIndex={-1} className="community">
      <h2>Community &amp; leadership</h2>
      <div className="feature">
        <div>
          <small>Chapter lead</small>
          <h3>The Hackers Meetup Hyderabad</h3>
          <p>
            I lead the Hyderabad chapter and organize monthly cybersecurity
            meetups.
          </p>
        </div>
        <img className="sky" src={hyderabadImage} alt="" />
      </div>
      <div className="papers">
        <div>
          <small>
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.6"
              fill="none"
            >
              <path d="M5 21V4m0 1c5-5 9 4 15 0v10c-6 4-10-5-15 0" />
            </svg>
            Capture the Flag
          </small>
          <h3>Developed 40+ CTF challenges</h3>
          <p>
            My challenges cover OSINT, web security, cloud, Kubernetes and PWN.
            I also develop CTF challenges for the Seasides Information Security
            Conference.
          </p>
        </div>
        <div>
          <small>
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.6"
              fill="none"
            >
              <path d="M8 6a4 4 0 0 1 8 0v6a4 4 0 0 1-8 0zM5 11v1a7 7 0 0 0 14 0v-1M12 19v3m-4 0h8" />
            </svg>
            Public speaking
          </small>
          <h3>Cybersecurity talks</h3>
          <p>
            I’ve spoken at the Telangana Police Department, SecurityBoat
            Hyderabad, Osmania College, VNR VJIET College, Vasavi College and
            Anurag University.
          </p>
        </div>
        <div>
          <small>
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.6"
              fill="none"
            >
              <path d="M12 13a3 3 0 1 0 0-6 3 3 0 1 0 0 6ZM6 21v-1a6 5 0 0 1 12 0v1M5 12a3 3 0 0 1 0-6M2 19v-1q0-3 3-3M19 6a3 3 0 0 1 0 6m0 3q3 0 3 3v1" />
            </svg>
            Founder &amp; former student coordinator
          </small>
          <h3>VJ Garuda Vigilance Club</h3>
          <p>
            I founded and led the cybersecurity club at VNR VJIET as its student
            coordinator.
          </p>
        </div>
        <div>
          <small>
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.6"
              fill="none"
            >
              <path d="M12 3v17M7 21h10M3 7l9-2 9 2M5 7l-4 8q4 5 8 0L5 7M1 15h8M19 7l-4 8q4 5 8 0l-4-8m-4 8h8" />
            </svg>
            Jury member
          </small>
          <h3>Nala Narsimha Reddy Engineering College</h3>
        </div>
      </div>
    </section>
  );
}
export function Contact({ go }) {
  return (
    <section id="contact" tabIndex={-1} className="contact">
      <div className="connect">
        <div>
          <h2>Get in touch</h2>
          <a className="email" href="mailto:karumurimehernadh02@gmail.com">
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <rect x="2" y="4.5" width="20" height="15" rx="3" />
              <path d="m3 6 9 7 9-7" />
            </svg>
            karumurimehernadh02@gmail.com
          </a>
          <div className="social">
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.linkedin.com/in/karumuri-mehernadh/"
            >
              <svg
                aria-hidden="true"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 9v11M4 4v.4M10 20V9m0 5c1-7 10-7 10 0v6" />
              </svg>
              LinkedIn ↗
            </a>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://github.com/mehernadh"
            >
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 21v-3q-7 1-7-6 0-3 2-4-1-2 0-5 3 0 5 2 3-1 6 0 2-2 5-2 1 3 0 5 2 1 2 4 0 7-7 6v3M9 20q-4 2-6-2" />
              </svg>
              GitHub ↗
            </a>
          </div>
        </div>
        <svg
          className="plane"
          viewBox="0 0 330 160"
          fill="none"
          aria-hidden="true"
        >
          <ellipse
            cx="216"
            cy="81"
            rx="97"
            ry="54"
            transform="rotate(-24 216 81)"
            stroke="#79bcb5"
            opacity=".29"
            strokeDasharray="1 5"
          />
          <circle cx="219" cy="80" r="65" fill="#589690" opacity=".11" />
          <path
            d="M0 120C64 168 146 82 98 76C42 68 92 201 195 96"
            stroke="#adddbe"
            strokeDasharray="5 6"
            strokeLinecap="round"
            strokeWidth="1.65"
            className="trail"
          />
          <g className="dart" strokeLinejoin="round">
            <path
              d="M145 68L285 21 233 127 202 98 180 114 181 82Z"
              fill="#557974"
            />
            <path d="M145 68L285 21 182 83Z" fill="#e4ffce" />
            <path d="M182 83L285 21 198 91 180 114Z" fill="#749d90" />
            <path d="M198 91L180 114 209 100Z" fill="#52776e" />
            <path d="M198 91L285 21 233 127Z" fill="#bbf382" />
            <path
              d="M198 91L285 21 233 127Z"
              stroke="#e3ffce"
              strokeWidth="1.2"
            />
          </g>
          <g fill="#d1f8cf">
            <path d="M153 19l1.6 7 7 1.6-7 1.6-1.6 7-1.6-7-7-1.6 7-1.6ZM293 89l1.4 6 6 1.4-6 1.4-1.4 6-1.4-6-6-1.4 6-1.4Z" />
            <circle cx="70" cy="60" r="1.8" />
            <circle cx="246" cy="138" r="2" />
            <circle cx="304" cy="50" r="1.6" />
          </g>
        </svg>
      </div>
      <footer>
        Karumuri Mehernadh
        <button onClick={() => go("home")}>Back to top ↑</button>
      </footer>
    </section>
  );
}
