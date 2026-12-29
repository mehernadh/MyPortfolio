export const skills = [
  {
    title: "Cyber risk & governance",
    color: "#b8ef87",
    icon: "M12 2L3.5 5.2V11c0 5 4.2 9 8.5 11 4.3-2 8.5-6 8.5-11V5.2ZM8.5 11.5 11 14l5-6",
    items: [
      "NIST CSF risk and maturity assessments",
      "Cybersecurity policies and procedures",
      "Third-party risk management (TPRM) audits, due diligence and assessments",
    ],
  },
  {
    title: "Audit & assurance",
    color: "#91cafa",
    icon: "M9 5H6q-2 0-2 2v13q0 2 2 2h12q2 0 2-2V7q0-2-2-2h-3M9 3h6v4H9zM8 12h8m-8 5h5",
    items: [
      "FFIEC IT audits and risk assessments",
      "Information and cybersecurity audits",
      "Vulnerability and patch management audits",
      "Microsoft Security, Privacy and Assurance (SSPA) assessments",
      "Incident response audits",
    ],
  },
  {
    title: "Business development & leadership",
    color: "#e2b2fa",
    icon: "M3 20h18M5 16v-3m6 3v-6m6 6v-4M3 9l6-5 5 3 6-5m-5 0h5v5",
    items: [
      "Prepared proposals for client engagements",
      "Drafted statements of work (SOWs)",
      "Participated in client risk reviews before contract sign-off",
      "Helped prepare project budgets and schedule team hours",
    ],
  },
  {
    title: "Frameworks & standards",
    color: "#94bdfa",
    icon: "M12 2 2 7l10 5 10-5ZM2 12l10 5 10-5M2 17l10 5 10-5",
    items: ["OWASP Top 10", "NIST CSF 2.0", "SOC 2", "FFIEC", "MITRE ATT&CK"],
  },
  {
    title: "Penetration testing",
    color: "#f6b28b",
    icon: "M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM12 1v5m0 12v5M1 12h5m12 0h5m-9 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0",
    items: [
      "Internal penetration testing",
      "External penetration testing",
      "External vulnerability assessment",
    ],
  },
  {
    title: "Operating systems",
    color: "#b9aeff",
    icon: "M4 3h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V5q0-2 2-2ZM8 21h8m-4-4v4M2 13h20",
    items: ["Windows", "Unix/Linux"],
  },
  {
    title: "Programming & scripting",
    color: "#66ddc7",
    icon: "M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",
    items: ["Python", "Bash", "PowerShell"],
  },
  {
    title: "Tools & technologies",
    color: "#f5cd80",
    icon: "M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10m-4.5-17.5 9 5",
    items: [
      "Amazon Web Services (AWS)",
      "SailPoint IIQ",
      "ServiceNow",
      "Burp Suite",
      "Qualys",
      "Nessus",
    ],
  },
];
export const certs = [
  {
    issuer: "SailPoint",
    title: "SailPoint Certified IdentityIQ Associate",
    link: "https://verify.skilljar.com/c/tpy3kkrf6n8z",
    color: "#82c9ff",
    icon: "M3 18h17L6 14l10-11-2 12M3 21q5-2 9 0t9 0",
  },
  {
    issuer: "ServiceNow",
    title: "ServiceNow Certified System Administrator",
    link: "https://drive.google.com/file/d/1U-q2ftQH4_4LqVe7_0BSFEByqj33MHMS/view?usp=sharing",
    color: "#91ebad",
    icon: "M4 12h16v8H4zM4 4h16v6H4zM7 7h1M7 16h1M13 7h4m-4 9h4",
  },
  {
    issuer: "ServiceNow",
    title:
      "ServiceNow Certified Implementation Specialist – Risk and Compliance",
    link: null,
    color: "#75dfcd",
    icon: "M12 2l8 3v6q0 7-8 11-8-4-8-11V5ZM8 11l3 3 5-6",
  },
  {
    issuer: "EC-Council",
    title: "Certified Ethical Hacker (CEH v12)",
    link: "https://drive.google.com/file/d/10zILY-H76m4FSUnuEcLu4cEGpIaTEzmp/view?usp=drivesdk",
    color: "#ffa09d",
    icon: "M3 4h18v16H3zM7 9l3 3-3 3m6 0h4",
  },
  {
    issuer: "Amazon Web Services (AWS)",
    title: "AWS Certified Cloud Practitioner",
    link: "https://cp.certmetrics.com/amazon/en/public/verify/credential/3319a09d3cae4333b1320bfd9b535ff7",
    color: "#ffbe71",
    icon: "M6 18a4 4 0 0 1-1-8 6 6 0 0 1 12-1 4.5 4.5 0 0 1 1 9z",
  },
  {
    issuer: "Simplilearn",
    title: "Post Graduate Program in Cyber Security",
    link: "https://success.simplilearn.com/fd641437-81d4-4183-9c74-1c2c4495356b#acc.MkLjTcVN",
    color: "#bdaaff",
    icon: "M1 9l11-5 11 5-11 5zM5 11v6q7 5 14 0v-6M22 10v7",
  },
];
export const sections = [
  "Home",
  "Experience",
  "Skills",
  "Certifications",
  "Achievements",
  "Community",
  "Contact",
];
export const commands = {
  whoami: "home",
  experience: "experience",
  skills: "skills",
  certs: "certifications",
  achievements: "achievements",
  community: "community",
  contact: "contact",
};
export function resolveSection(input) {
  const key = input.trim().toLowerCase();
  if (key === "home" || key === "certifications") return key;
  return Object.hasOwn(commands, key) ? commands[key] : null;
}
