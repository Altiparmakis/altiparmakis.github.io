/*
  All site content lives in this one object. Edit values here, save, push.
  The layout code (app.js) reads RECORD and never needs to change for content edits.

  Activity lines use a tiny markup:
    **text**  new value (bold)
    ~~text~~  old value (struck through)
    ->        arrow
*/
window.RECORD = {
  meta: {
    table: "u_profile",
    tableLabel: "Profile",
    number: "KA0000001",
    sysId: "c0ffee0d5e7a4c11ab1e2024de5c2026",
    updatedBy: "k.altiparmakis",
    url: "https://altiparmakis.github.io/"
  },

  person: {
    name: "Konstantinos Altiparmakis",
    state: "Active",
    photo: {
      webp: "assets/photo.webp",
      jpg: "assets/photo.jpg",
      smallWebp: "assets/photo-96.webp",
      smallJpg: "assets/photo-96.jpg"
    }
  },

  links: {
    email: "kwnstantinosalti@gmail.com",
    linkedin: "https://www.linkedin.com/in/konstantinos-altiparmakis-4b02242a6/",
    github: "https://github.com/Altiparmakis",
    credly: "https://www.credly.com/badges/f2bfb652-d0b8-443f-a2e1-b77d366febd3/public_url"
  },

  /* Form fields, in reading order. `name` is the field name shown on hover. */
  fields: [
    { id: "role", name: "u_role", label: "Role", value: "ServiceNow Developer" },
    { id: "company", name: "u_company", label: "Company", value: "Empedus" },
    { id: "location", name: "u_location", label: "Location", value: "Thessaloniki, GR" },
    { id: "since", name: "u_since", label: "Since", value: "Jun 2026" },
    { id: "certification", name: "u_certification", label: "Certification", value: "CSA", link: "credly", verified: true },
    { id: "education", name: "u_education", label: "Education", value: "BSc Applied Informatics, University of Macedonia, 2024" },
    { id: "stack", name: "u_stack", label: "Stack", list: ["JavaScript", "Glide", "Next.js", "React", "TypeScript", "PostgreSQL"], full: true },
    { id: "short_description", name: "short_description", label: "Short description", value: "Turning messy processes into apps people actually use.", full: true }
  ],

  /* Related lists, shown as tabs in this order. Off-duty `keywords` are extra command palette search terms. */
  experience: {
    label: "Experience",
    filter: "All > Profile = KA0000001",
    rows: [
      { number: "EXP0003", role: "ServiceNow Developer", company: "Empedus", start: "Jun 2026", end: "", state: "Active" },
      { number: "EXP0002", role: "IT Specialist", company: "Greek Army", start: "May 2025", end: "May 2026", state: "Closed Complete" },
      { number: "EXP0001", role: "Barista & Shift Supervisor", company: "Today Group", start: "Sep 2019", end: "Nov 2023", state: "Closed Complete" }
    ]
  },

  projects: {
    label: "Projects",
    filter: "All > Owner = k.altiparmakis",
    rows: [
      {
        number: "PRJ0003",
        name: "JobTrack",
        description: "Job application tracker with a drag-and-drop board",
        stack: ["Next.js", "Tailwind", "Clerk", "Prisma", "Neon PostgreSQL"],
        live: "https://jobtrack-opal.vercel.app/",
        code: [{ label: "Code", url: "https://github.com/Altiparmakis/JobFlow" }],
        shot: { webp: "assets/jobtrack.webp", png: "assets/jobtrack.png", width: 1200, height: 749 }
      },
      {
        number: "PRJ0002",
        name: "Lottery DApp",
        description: "Ethereum lottery with a Solidity contract",
        stack: ["React", "Web3.js", "Solidity"],
        live: "https://altiparmakis.github.io/my-Lottery-DApp/",
        code: [{ label: "Code", url: "https://github.com/Altiparmakis/my-Lottery-DApp" }],
        note: { label: "Requires", value: "MetaMask" },
        shot: { webp: "assets/lottery-dapp.webp", png: "assets/lottery-dapp.png", width: 1200, height: 461 }
      },
      {
        number: "PRJ0001",
        name: "Library Manager",
        description: "Book records management",
        stack: ["Java", "Spring Boot", "PostgreSQL"],
        live: "https://altiparmakis.github.io/library-frontend/index.html",
        code: [
          { label: "Frontend code", url: "https://github.com/Altiparmakis/library-frontend" },
          { label: "Backend code", url: "https://github.com/Altiparmakis/library-backend" }
        ],
        shot: { webp: "assets/library-manager.webp", png: "assets/library-manager.png", width: 704, height: 440 }
      }
    ]
  },

  certifications: {
    label: "Certifications",
    filter: "All > User = k.altiparmakis",
    rows: [
      { name: "ServiceNow Certified System Administrator (CSA)", issuer: "ServiceNow", issued: "Dec 2026", state: "Valid", link: "credly" }
    ]
  },

  offDuty: {
    label: "Off-duty",
    filter: "All > Off duty = true",
    rows: [
      { key: "gym", category: "Training", item: "Gym, a lot", state: "In Progress", keywords: ["gym", "training", "lifting"] },
      { key: "games", category: "Games", item: "PUBG, mostly", state: "In Progress", keywords: ["games", "gaming", "pubg"] },
      { key: "music", category: "Music", item: "Avenged Sevenfold, RHCP", state: "Always On", keywords: ["music", "a7x", "avenged sevenfold", "rhcp", "red hot chili peppers"] }
    ]
  },

  /* Activity stream, newest first. `target` is where the entry jumps to. */
  activity: [
    { when: "2026-12", line: "Certification added: **CSA**", target: { field: "certification" } },
    { when: "2026-06", line: "Role changed: ~~Candidate~~ -> **ServiceNow Developer**", target: { field: "role" } },
    { when: "2025-05", line: "Assigned to: **Greek Army**, IT Specialist", target: { list: "experience", row: "EXP0002" } },
    { when: "2024-07", line: "Education: **BSc Applied Informatics**, state -> Complete", target: { field: "education" } },
    { when: "2019-09", line: "Started: **Barista**, Today Group", target: { list: "experience", row: "EXP0001" } }
  ]
};
