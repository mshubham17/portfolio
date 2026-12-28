export const PROFILE = {
  name: "Shubham Mehta",
  first: "Shubham",
  last: "Mehta",
  role: "Developer, tinkerer, occasional stargazer",
  intro:
    "I'm an aspiring Full-Stack Developer and a passionate learner who believes that how we build is just as important as what we build.",
  email: "mehtashubham172@gmail.com",
  github: "https://github.com/mshubham17",
  linkedin: "https://www.linkedin.com/in/shubham172",
  cv: "/Shubham's Resume.pdf",
  site: "https://mshubham.vercel.app",
};

export const ABOUT = {
  lead: "I like knowing how things work, and then building something small to check I actually understood it.",
  paragraphs: [
    "Away from the keyboard I watch a lot of films, read, and fall down rabbit holes about history, geopolitics, aviation, astronomy and espionage. I'm curious about how systems work, whether in technology or real world.",
  ],
  interests: [
    {
      label: "Software",
      note: "Web apps, from the form fields to the deploy.",
    },
    {
      label: "Hardware & IoT",
      note: "Arduino, ESP32, sensors and the wires in between.",
    },
    { label: "Astronomy", note: "Orbits, satellites and the night sky." },
    {
      label: "Aviation",
      note: "Anything that flies, and how it stays up there.",
    },
  ],
  quotes: [
    {
      text: "We are all in the gutter, but some of us are looking at the stars.",
      by: "Oscar Wilde",
    },
    {
      text: "It's not that I'm so smart, it's just that I stay with problems longer.",
      by: "Albert Einstein",
    },
    {
      text: "The best way to predict the future is to invent it.",
      by: "Alan Kay",
    },
    {
      text: "The man who moves a mountain begins by carrying away small stones.",
      by: "Confucius",
    },
    { text: "Well done is better than well said.", by: "Benjamin Franklin" },
    {
      text: "It always seems impossible until it's done.",
      by: "Nelson Mandela",
    },
    {
      text: "The journey of a thousand miles begins with a single step.",
      by: "Lao Tzu",
    },
    {
      text: "Success is nothing more than a few simple disciplines, practiced every day.",
      by: "Jim Rohn",
    },
    {
      text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
      by: "Aristotle",
    },
    { text: "Discipline equals freedom.", by: "Jocko Willink" },
    {
      text: "What I cannot create, I do not understand.",
      by: "Richard Feynman",
    },
    {
      text: "The first principle is that you must not fool yourself, and you are the easiest person to fool.",
      by: "Richard Feynman",
    },
    { text: "Nature cannot be fooled.", by: "Richard Feynman" },
    { text: "We are a way for the cosmos to know itself.", by: "Carl Sagan" },
    {
      text: "Remember to look up at the stars and not down at your feet.",
      by: "Stephen Hawking",
    },
    {
      text: "If I have seen further, it is by standing on the shoulders of giants.",
      by: "Isaac Newton",
    },
    {
      text: "We can only see a short distance ahead, but we can see plenty there that needs to be done.",
      by: "Alan Turing",
    },
    {
      text: "Any sufficiently advanced technology is indistinguishable from magic.",
      by: "Arthur C. Clarke",
    },
    {
      text: "The only way of discovering the limits of the possible is to venture a little way past them into the impossible.",
      by: "Arthur C. Clarke",
    },
    {
      text: "Simplicity is prerequisite for reliability.",
      by: "Edsger W. Dijkstra",
    },
    { text: "Talk is cheap. Show me the code.", by: "Linus Torvalds" },
    {
      text: "Perfection is achieved, not when there is nothing more to add, but when there is nothing left to take away.",
      by: "Antoine de Saint-Exupéry",
    },
    {
      text: "We choose to go to the Moon in this decade and do the other things, not because they are easy, but because they are hard.",
      by: "John F. Kennedy",
    },
  ],
};

export const EXPERIENCE = [
  {
    company: "Aetos Digilog",
    role: "Associate Intern",
    period: "Apr – Dec 2026",
    points: [
      "Built Power BI dashboards to track warehouse KPIs, inventory movement and operational performance.",
      "Worked through WMS data with SQL and Excel to find bottlenecks in warehouse workflows.",
    ],
  },
  {
    company: "Self-employed",
    role: "Freelance Software Developer",
    period: "Jan – Feb 2026",
    points: [
      "Built a few small, responsive websites and landing pages for clients with React and Next.js.",
      "Deployed them on Vercel.",
    ],
  },
  {
    company: "Acrivision Technologies",
    role: "Associate Intern",
    period: "Jan – Jun 2025",
    points: [
      "Worked on a web app that lets engineers configure and view telecom tower structures in an interactive 3D interface.",
      "Designed a multi-step form workflow with validation and conditional fields to make complex inputs easier to enter.",
    ],
  },
  {
    company: "Corporate Infotech",
    role: "Python Intern",
    period: "Jun – Aug 2023",
    points: [
      "Built a predictive maintenance system that analyses equipment data to flag likely failures early.",
      "Automated routine infrastructure update tasks.",
    ],
  },
];

export const PROJECTS = [
  {
    title: "DocuAsk",
    year: "2026",
    kind: "Web · AI · Document search",
    image: "/projects/docuask.jpg",
    width: 1200,
    height: 720,
    blurb:
      "Upload PDFs, ask a question, and get an answer with the page number and the exact quote. If the answer isn't in the documents, it says so.",
    notes: [
      "Searches by meaning and by keyword, then a small local model reranks the results before Gemini answers.",
      "Checks that every quote is really on the page it cites, and hides the answer if it isn't.",
      "Search finds every page needed for 27 of 30 test questions, measured on five public NASA and science PDFs.",
    ],
    tags: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Gemini"],
    code: "https://github.com/mshubham17/DocuAsk",
    live: "https://docu-ask-nu.vercel.app",
  },
  {
    title: "ISS Tracker",
    year: "2026",
    kind: "Web · 3D · Live data",
    image: "/projects/iss.jpg",
    width: 1000,
    height: 528,
    blurb:
      "An interactive 3D globe that follows the International Space Station as it orbits Earth, live. Built for fun, and out of a real appreciation for one of the best things people have ever engineered.",
    notes: [
      "Polls the Where The ISS At API for live position, altitude, speed and footprint.",
      "Reverse-geocodes the ground point with BigDataCloud, so it can say what the station is flying over.",
      "Shades the globe's day and night sides from the Sun's position.",
      "Follow, orbit and reset camera modes, plus a live telemetry panel.",
    ],
    tags: ["JavaScript", "Vite", "3D rendering", "REST APIs"],
    code: "https://github.com/mshubham17/Iss-Tracker",
    live: "https://iss-tracker-tan.vercel.app",
  },
  {
    title: "This Portfolio",
    year: "2026",
    kind: "Web",
    image: "/projects/portfolio-v2.jpg",
    width: 1600,
    height: 844,
    caption: "Screenshot of the previous version",
    blurb:
      "The site you're on. Content lives in a single data file, and each redesign gets to be a design exercise.",
    notes: [
      "Vite, React 19 and Tailwind CSS v4.",
      "Scroll reveals and the cursor use IntersectionObserver and a single animation loop. No animation library.",
    ],
    tags: ["React", "Tailwind CSS", "Vite"],
    code: "https://github.com/mshubham17/portfolio",
    live: "https://mshubham.vercel.app",
  },
  {
    title: "Drowning Detection",
    year: "2026",
    kind: "Computer vision",
    image: "/projects/drowning.jpg",
    width: 1000,
    height: 690,
    blurb:
      "A computer-vision safety system that analyses swimming videos and gives each one a drowning-risk score.",
    notes: [
      "An object-detection model finds people in the water, then motion analysis tracks how they move.",
      "Wrapped in a Streamlit interface with a demo video you can try in the browser.",
    ],
    tags: ["Python", "PyTorch", "OpenCV", "Streamlit"],
    code: "https://github.com/mshubham17/Drowning-Detection",
    live: "https://drowning-detection-vh9z95a68jhonohxhb59ce.streamlit.app/#try-with-a-demo-video",
  },
  {
    title: "Soil Sentry",
    kind: "Hardware",
    image: "/projects/soil-sentry.jpg",
    width: 1000,
    height: 610,
    blurb:
      "An Arduino soil-moisture monitor that reads analog sensors in real time to help with precise irrigation.",
    notes: [
      "Analog moisture sensors read by an Arduino, with the logic written in C++.",
    ],
    tags: ["Arduino", "C++", "Sensors"],
    code: null,
  },
  {
    title: "Wireless Switch",
    kind: "Hardware",
    image: "/projects/wireless-switch.jpg",
    width: 1000,
    height: 610,
    blurb:
      "An Arduino remote that switches household appliances over RF modules.",
    notes: [
      "RF transmitter and receiver modules paired with an Arduino, programmed in C++.",
    ],
    tags: ["Arduino", "C++", "RF"],
    code: "https://github.com/mshubham17/wireless-swtich",
  },
];

export const STACK = [
  {
    group: "Languages",
    items: ["JavaScript", "Python", "C++", "SQL", "HTML & CSS"],
  },
  {
    group: "Web",
    items: ["React", "Next.js", "Node.js", "Tailwind CSS", "Vite", "Bootstrap", "iTwin"],
  },
  {
    group: "Data & vision",
    items: ["PyTorch", "OpenCV", "Streamlit", "MongoDB", "Power BI"],
  },
  { group: "Hardware", items: ["ESP32", "Arduino", "Sensors & RF modules"] },
  { group: "Tools", items: ["Git", "GitHub", "Docker", "Vercel"] },
];

export const EXPLORING = [
  {
    title: "Modern frontend",
    where: "In the browser",
    note: "Getting better at JavaScript and React, and caring about the small details that make an interface feel good.",
  },
  {
    title: "Web development",
    where: "On the server",
    note: "Building and shipping small full-stack apps end to end, from the API to the deploy.",
  },
  {
    title: "ESP32 & IoT",
    where: "On the bench",
    note: "Getting sensor readings off a breadboard, onto Wi-Fi and into something you can actually look at.",
  },
  {
    title: "Astronomy & space tech",
    where: "Overhead",
    note: "Orbits, satellites and the night sky. The ISS Tracker came out of this one.",
  },
];

export const CONTACT = {
  note: [
    "I'm looking for internships and full time opportunities where I can work on real world projects, contribute, and keep learning.",
    "If you're building something interesting, have an opportunity in mind, or just want to talk about space and aviation, I'd love to hear from you.",
  ],
};
