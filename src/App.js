import "./App.css";
import React, { useState, useRef, useEffect } from "react";

const experiences = [
  {
    company: "ElevioBiz",
    position: "Solutions Architect & Software Engineer",
    location: "Houston, TX, USA",
    capacity: "Part-time Remote",
    toolsAndTech: ["VR", "Android", "Web", "n8n", "Voice AI"],
    image: require("./assets/eleviobiz.webp"),
    duration: "September 2025 - Current",
    current: true,
    description: [
      "Built a connected <b>VR, Android, and Web</b> ecosystem to stream and analyse eye-movement metrics for clinical brain concussion analysis.",
      "Deployed conversational <b>Voice AI agents</b> to automate medical appointment booking with context-aware scheduling pipelines.",
      "Architected end-to-end automation workflows via <b>n8n</b>, integrating medical EMR APIs and backend systems.",
      "Designed and optimised scalable cross-platform systems from initial design to production-ready deployment.",
    ],
  },
  {
    company: "Hayaland Inc.",
    position: "Game Developer",
    location: "Tokyo, Japan",
    capacity: "Full-time Remote",
    toolsAndTech: ["Unity 3D", "PlayFab", "Photon", "Blockchain"],
    image: require("./assets/hayaland.jpeg"),
    duration: "September 2024 - Current",
    current: true,
    description: [
      "Designed and built core gameplay, combat, progression, UI, and scene flow for a production <b>mobile blockchain tower-defence</b> title.",
      "Implemented dozens of unique units with animation pipelines, attributes, abilities, status effects, and data-driven balancing.",
      "Built meta loops including <b>gacha</b>, collectable upgrades, missions, currencies, energy, player levelling, and in-app purchases.",
      "Integrated authentication, cloud saves, virtual economy, competitive leaderboards, <b>Phantom Crypto wallet</b>, and third-party APIs.",
      "Delivered <b>150+ C# modules</b> with async cloud I/O, persistent player state, localisation-ready UI, and mobile store compliance.",
    ],
  },
  {
    company: "Texinity SMC Pvt. Ltd.",
    position: "Contractual Game Developer",
    location: "Islamabad, Pakistan",
    capacity: "Contractual Hybrid",
    toolsAndTech: ["Unity 3D", "Blender"],
    image: require("./assets/texinity.jpg"),
    duration: "April 2024 - May 2024",
    description: [
      "Developed a <b>story-mode simulation game</b> using Unity.",
      "Designed and developed <b>6+ levels</b> along with their UI, environment and the core game loop.",
      "Integrated <b>proprietary hardware</b> within the Game.",
      "Integrated an <b>AI voice assistant</b> and numerous other third-party SDKs.",
      "Debugged and revised features numerous times to exactly fit the client's needs.",
    ],
  },
  {
    company: "M.H.F.L Studios",
    position: "Lead Game Developer",
    location: "Islamabad, Pakistan",
    capacity: "Full-time Remote",
    image: require("./assets/mhfl.jpg"),
    toolsAndTech: ["Unity 3D", "Blender"],
    duration: "August 2023 - September 2024",
    description: [
      "Led the development team, adhering to project deadlines.",
      "Solely developed <b>core game mechanics</b>.",
      "Utilised remote collaboration tools, implementing a seamless remote work experience.",
      "Collaborated with artists and marketers to complete successful projects while leading the development team.",
      "Achieved <b>~45,000 combined downloads</b> with an average rating of <b>4.2 stars</b>.",
    ],
  },
  {
    company: "Simp Studios",
    position: "Founder | Lead Software Engineer",
    location: "Islamabad, Pakistan",
    capacity: "Founder",
    image: require("./assets/simpstudios.png"),
    toolsAndTech: ["Unity 3D", "Blender", "Android"],
    duration: "Sept 2018 - Current",
    description: [
      "Designed, developed, tested and published numerous Games and Apps for the Google Play Store.",
      "Achieved <b>~11,300 active downloads</b> across <b>~172 different countries</b> and territories.",
      "Maintained an average of <b>~4.75-star reviews</b>, signifying user satisfaction.",
    ],
  },
  {
    company: "The Pro Programmer",
    position: "Director | Lead Software Engineer",
    location: "Islamabad, Pakistan",
    capacity: "Founder",
    image: require("./assets/theproprogrammer.png"),
    toolsAndTech: ["Unity 3D", "Blender", "Android"],
    duration: "Jan 2017 - Current",
    description: [
      "Director & Lead software developer at my own small start-up, providing software development services.",
      "Achieved a turnover equivalent to a <b>thousand dollars</b> even before my 18th birthday.",
      "Hired client acquisition and lead generation experts.",
      "Operating over numerous different social platforms developing solutions for clients across the globe.",
      "Worked with numerous small and large-scale Local and International corporations.",
      "Clients relating to the Architecture, Automotive, Real Estate, Gaming, and many more industries.",
      "Proof of work can be provided on demand.",
    ],
  },
];

const socialLinks = [
  { link: "https://www.instagram.com/theproprogrammer", className: "fa-brands fa-instagram" },
  { link: "https://www.linkedin.com/in/abdullah-asim-2004/", className: "fa-brands fa-linkedin" },
  { link: "https://www.facebook.com/StudiosDeSimp/", className: "fa-brands fa-facebook" },
  { link: "https://www.youtube.com/channel/UCmRoGehyqEmDQLLQDh4610A", className: "fa-brands fa-youtube" },
  { link: "https://github.com/TheProProgrammer", className: "fa-brands fa-github" },
  { link: "https://twitter.com/studiosdesimp", className: "fa-brands fa-twitter" },
  { link: "https://discord.com/users/1134147456964239584", className: "fa-brands fa-discord" },
  { link: "https://wa.me/923490569480", className: "fa-brands fa-whatsapp" },
];

const CAREER_START = new Date(2017, 0, 1);

function getYearsOfExperience() {
  const now = new Date();
  let years = now.getFullYear() - CAREER_START.getFullYear();
  const hasHadAnniversary =
    now.getMonth() > CAREER_START.getMonth() ||
    (now.getMonth() === CAREER_START.getMonth() && now.getDate() >= CAREER_START.getDate());
  if (!hasHadAnniversary) years -= 1;
  return `${Math.max(years, 0)}+`;
}

const stats = [
  { amount: getYearsOfExperience(), description: "Years of Experience" },
  { amount: "30+", description: "Client Projects" },
  { amount: "8+", description: "Projects on the Store" },
];

const skills = [
  {
    category: "Languages",
    chips: [
      { name: "C#", classname: "fa-solid fa-code" },
      { name: "Java", classname: "fa-brands fa-java" },
      { name: "C++", classname: "fa-solid fa-code" },
      { name: "C", classname: "fa-solid fa-code" },
      { name: "JavaScript", classname: "fa-brands fa-js" },
      { name: "Python", classname: "fa-brands fa-python" },
    ],
  },
  {
    category: "Tools & Platforms",
    chips: [
      { name: "Unity3D", classname: "fa-brands fa-unity" },
      { name: "Unreal Engine", classname: "unreal" },
      { name: "Blender", classname: "blender" },
      { name: "GitHub", classname: "fa-brands fa-github" },
      { name: "Jira", classname: "jira" },
      { name: "n8n", classname: "fa-solid fa-diagram-project" },
      { name: "Android", classname: "fa-brands fa-android" },
      { name: "iOS", classname: "fa-brands fa-apple" },
      { name: "Web", classname: "fa-solid fa-globe" },
    ],
  },
  {
    category: "Frameworks",
    chips: [
      { name: "Unity Cloud SDK", classname: "fa-brands fa-unity" },
      { name: "Photon", classname: "photon" },
      { name: "Firebase", classname: "firebase" },
      { name: "AdMob", classname: "admob" },
      { name: "Amazon Web Services", classname: "fa-brands fa-aws" },
      { name: "Azure PlayFab", classname: "azure" },
      { name: "Play Games API", classname: "games" },
      { name: "VR SDK", classname: "vr" },
      { name: "AR SDK", classname: "ar" },
      { name: "REST / EMR APIs", classname: "fa-solid fa-server" },
    ],
  },
  {
    category: "Specialisations",
    chips: [
      { name: "HIPAA Compliance", classname: "fa-solid fa-shield-halved" },
      { name: "Voice AI Agents", classname: "fa-solid fa-microphone" },
      { name: "Blockchain / Crypto Wallets", classname: "fa-brands fa-bitcoin" },
      { name: "Agile Leadership", classname: "fa-solid fa-users" },
      { name: "Data-Driven Design", classname: "fa-solid fa-chart-line" },
    ],
  },
];

const education = {
  degree: "Bachelor of Science in Computer Science (BS.CS)",
  school: "COMSATS University Islamabad",
  location: "Islamabad, Pakistan",
  duration: "Fall 2021 - Spring 2025",
};

const projects = [
  {
    title: "Meta Frontier",
    description: "Production mobile blockchain tower-defence — units, meta loops, cloud economy, and wallet flows.",
    thumbnail: require("./assets/projects/metafrontier.jpg"),
    trailer: require("./assets/projects/metafrontier.mp4"),
    link: "https://x.com/xmeta_frontier",
    tags: ["Unity", "Blockchain", "Live Economy"],
  },
  {
    title: "Drift Racing Legends",
    description: "High-speed drifting with car customisation and race maps on Google Play.",
    thumbnail: require("./assets/projects/drift.png"),
    trailer: require("./assets/projects/drift.mp4"),
    link: "https://play.google.com/store/apps/details?id=com.MHFLStudios.DriftLegends&hl=fr",
    tags: ["Unity", "Racing", "Mobile"],
  },
  {
    title: "Fruit Slice",
    description: "Merge similar fruits, chase the watermelon, and keep the score climbing.",
    thumbnail: require("./assets/projects/fruit1.jpg"),
    trailer: require("./assets/projects/fruit1.mp4"),
    link: "https://play.google.com/store/apps/details?id=com.MHFLStudios.FruitSlice&hl=en",
    tags: ["Unity", "Puzzle", "Mobile"],
  },
  {
    title: "Mega Merge Fruit",
    description: "Connect and pop similar fruits for record-breaking merge scores.",
    thumbnail: require("./assets/projects/fruit2.jpg"),
    link: "https://play.google.com/store/apps/details?id=com.MHFLStudios.StickyFruits&hl=en_US",
    tags: ["Unity", "Puzzle", "Mobile"],
  },
  {
    title: "Shape Blast | Number Game",
    description: "Logic and gravity — shoot shapes down before they reach the top.",
    thumbnail: require("./assets/projects/numbergame.jpg"),
    link: "https://play.google.com/store/apps/details?id=com.MHFLStudios.NumberGame&hl=en_US",
    tags: ["Unity", "Puzzle", "Mobile"],
  },
  {
    title: "Escubar",
    description: "Swerve and hop through platforms, set highscores, compete with friends.",
    thumbnail: require("./assets/projects/escubar.png"),
    link: "https://play.google.com/store/apps/details?id=com.theproprogrammer.Escubar&hl=en_US",
    tags: ["Unity", "Arcade", "Mobile"],
  },
  {
    title: "Undisclosed",
    description: "Story-mode simulation with 6+ levels, proprietary hardware, and an AI voice assistant.",
    thumbnail: require("./assets/projects/confidential.jpg"),
    link: "",
    confidential: true,
    tags: ["Unity", "Simulation", "Hardware"],
  },
];

const LINKEDIN_RECOMMENDATIONS =
  "https://www.linkedin.com/in/abdullah-asim-2004/details/recommendations/";

const recommendations = [
  {
    name: "Hammad Saeedi",
    position:
      "Engineering @ Securiti.ai | Building infra & AI powered products | AI Security • Go • Kubernetes • Next.js • TypeScript • FastAPI • GenAI",
    date: "July 4, 2024",
    relation: "Hammad and Abdullah studied together",
    text:
      "If you're looking for Game Developer with in depth knowlege of Games Dynamics, Abdullah is the right guy for you. His communication, technical skills, analysis skills and suggestions will never let you down when it comes to game development, andriod or an over-all problem solver. Keep up, Good work.",
  },
  {
    name: "Rida-e-Noor Gilani",
    position:
      "Co-Founder & COO @Texinity | Launched vyzno.io | Executive Director, WELB Federal CEO Minds Pakistan",
    date: "June 2, 2024",
    relation: "Rida-e-Noor was Abdullah’s client",
    text:
      "Abdullah is a brilliant problem-solver who analyzes complex issues, identifies key challenges, and develops innovative solutions. He thinks critically, works efficiently, and delivers smart results on time, making him a valuable asset with a knack for creative and effective project contributions.",
  },
  {
    name: "Abdul Durrani",
    position:
      "AI Security, Strategy & Executive Leadership | Helping Enterprises Secure Rapid AI Adoption & Defend Against Emerging AI Threats | MBA | M.S. Computer Science | 25+ Industry Recognized Certifications",
    date: "September 17, 2023",
    relation: "Abdul managed Abdullah directly",
    text:
      "Abdullah is a passionate software developer. He has worked alongside me for a few projects and I found him to be highly skillful and hardworking.",
  },
  {
    name: "Saad Zafar",
    position:
      "Technical Game Developer | Unity Developer | Gameplay Systems | Technical Artist | XR & Simulation",
    date: "September 14, 2023",
    relation: "Saad managed Abdullah directly",
    text:
      "Smart, Resourceful and Passionate are words I would use to describe Abdullah. A great resource in game development, wide breadth of knowledge and has the management skills necessary to guide junior developers. A great asset for any company.",
  },
];

function App() {
  return (
    <div className="site">
      <Hero />
      <main>
        <Projects />
        <ExperienceList />
        <Education />
        <Skills />
        <Recommendations />
        <Footer />
      </main>
      <a
        className="resume-fab"
        href="/Resume.pdf"
        download="Abdullah Asim Game Developer Resume.pdf"
      >
        Download resume
      </a>
    </div>
  );
}

function Hero() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {});
  }, []);

  return (
    <header className="hero">
      <div className="hero-media" aria-hidden="true">
        <video
          ref={videoRef}
          className="hero-video"
          muted
          loop
          playsInline
          autoPlay
          poster={projects[0].thumbnail}
        >
          <source src={projects[0].trailer} type="video/mp4" />
        </video>
        <div className="hero-scrim" />
      </div>

      <nav className="hero-nav">
        <span className="nav-mark">AA</span>
        <div className="nav-links">
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#connect">Connect</a>
        </div>
      </nav>

      <div className="hero-content">
        <p className="hero-kana">アブドラ・アシム</p>
        <h1 className="hero-name">Abdullah Asim</h1>
        <p className="hero-line">
          An experienced Game Developer and Software Engineer with an unending passion to craft the next big thing.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">
            View work
          </a>
          <a
            className="btn btn-ghost"
            href="/Resume.pdf"
            download="Abdullah Asim Game Developer Resume.pdf"
          >
            Resume
          </a>
        </div>
        <div className="hero-stats" aria-label="Highlights">
          {stats.map((stat) => (
            <div className="stat" key={stat.description}>
              <div className="stat-amount">{stat.amount}</div>
              <div className="stat-label">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}

function Projects() {
  return (
    <section className="section projects" id="projects">
      <div className="section-head">
        <h2>Selected work</h2>
        <p>Titles and systems I’ve shipped across mobile, blockchain, and simulation.</p>
      </div>
      <div className="projects-showcase">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
            featured={index === 0}
          />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, featured, index }) {
  const [isVisible, setIsVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef(null);
  const mediaRef = useRef(null);

  const handleClick = () => {
    if (project.link) window.open(project.link, "_blank", "noopener,noreferrer");
  };

  useEffect(() => {
    const node = mediaRef.current;
    if (!node || !project.trailer) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [project.trailer]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isVisible || hovered) video.play().catch(() => {});
    else {
      video.pause();
      video.currentTime = 0;
    }
  }, [isVisible, hovered]);

  return (
    <article
      className={`project-tile ${featured ? "featured" : ""} ${index % 2 === 1 ? "flip" : ""} ${project.link ? "clickable" : ""}`}
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onKeyDown={(e) => {
        if (project.link && (e.key === "Enter" || e.key === " ")) handleClick();
      }}
      role={project.link ? "link" : undefined}
      tabIndex={project.link ? 0 : undefined}
    >
      <div className="project-media" ref={mediaRef}>
        {project.trailer ? (
          <video ref={videoRef} muted loop playsInline poster={project.thumbnail}>
            <source src={project.trailer} type="video/mp4" />
          </video>
        ) : (
          <img src={project.thumbnail} alt="" />
        )}
        {project.trailer && <span className="project-media-cue">Trailer</span>}
      </div>
      <div className="project-copy">
        <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
        <h3>{project.confidential ? <em>{project.title}</em> : project.title}</h3>
        <p>{project.description}</p>
        {project.tags?.length > 0 && (
          <ul className="project-tags">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
        <span className="project-cta">
          {project.link ? "Open project" : "Confidential"}
        </span>
      </div>
    </article>
  );
}

function ExperienceList() {
  return (
    <section className="section experience" id="experience">
      <div className="section-head">
        <h2>Experience</h2>
        <p>From studio leadership to production systems and clinical platforms.</p>
      </div>
      <div className="experience-list">
        {experiences.map((exp) => (
          <article className={`experience-row ${exp.current ? "current" : ""}`} key={exp.company}>
            <img src={exp.image} alt="" className="experience-logo" />
            <div className="experience-body">
              <div className="experience-top">
                <div>
                  <h3>{exp.company}</h3>
                  <p className="experience-role">{exp.position}</p>
                  {(exp.location || exp.capacity) && (
                    <p className="experience-place">
                      {exp.location}
                      {exp.location && exp.capacity ? " · " : ""}
                      {exp.capacity}
                    </p>
                  )}
                </div>
                <p className="experience-duration">
                  {exp.duration.split(" ").map((word, i) =>
                    word.toLowerCase() === "current" ? (
                      <span key={i} className="live">
                        {word}{" "}
                      </span>
                    ) : (
                      <span key={i}>{word} </span>
                    )
                  )}
                </p>
              </div>
              <ul className="experience-points">
                {exp.description.map((desc, i) => (
                  <li key={i} dangerouslySetInnerHTML={{ __html: desc }} />
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section education">
      <div className="section-head">
        <h2>Education</h2>
      </div>
      <article className="education-row">
        <img src={require("./assets/comsats.png")} alt="" className="experience-logo" />
        <div>
          <h3>{education.degree}</h3>
          <p className="experience-role">
            {education.school} · {education.location}
          </p>
          <p className="experience-duration">{education.duration}</p>
        </div>
      </article>
    </section>
  );
}

function Skills() {
  return (
    <section className="section skills">
      <div className="section-head">
        <h2>Toolkit</h2>
        <p>Languages, engines, and platforms I use to ship.</p>
      </div>
      {skills.map((skillCategory) => (
        <div className="skill-block" key={skillCategory.category}>
          <h3>{skillCategory.category}</h3>
          <div className="skill-list">
            {skillCategory.chips.map((skill) => (
              <span className="skill-chip" key={skill.name}>
                <i className={skill.classname} aria-hidden="true" />
                <span>{skill.name}</span>
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

function RecommendationCard({ rec, onOpen }) {
  return (
    <article
      className="rec-card"
      role="link"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onOpen();
      }}
    >
      <div className="rec-card-top">
        <h3>{rec.name}</h3>
        <p className="rec-position">{rec.position}</p>
        <p className="rec-meta">
          <span>{rec.date}</span>
          <span aria-hidden="true"> · </span>
          <span>{rec.relation}</span>
        </p>
      </div>
      <p className="rec-text">“{rec.text}”</p>
      <span className="rec-link">View on LinkedIn →</span>
    </article>
  );
}

function Recommendations() {
  const openLinkedIn = () => {
    window.open(LINKEDIN_RECOMMENDATIONS, "_blank", "noopener,noreferrer");
  };

  const loopedForward = [...recommendations, ...recommendations];
  const loopedReverse = [
    ...[...recommendations].reverse(),
    ...[...recommendations].reverse(),
  ];

  return (
    <section className="section recommendations">
      <div className="section-head">
        <h2>Recommendations</h2>
        <p>Notes from people I’ve built with.</p>
      </div>
      <div className="rec-marquee-stack">
        <div className="rec-marquee">
          <div className="rec-track">
            {loopedForward.map((rec, index) => (
              <RecommendationCard
                key={`${rec.name}-fwd-${index}`}
                rec={rec}
                onOpen={openLinkedIn}
              />
            ))}
          </div>
        </div>
        <div className="rec-marquee">
          <div className="rec-track rec-track-reverse">
            {loopedReverse.map((rec, index) => (
              <RecommendationCard
                key={`${rec.name}-rev-${index}`}
                rec={rec}
                onOpen={openLinkedIn}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer" id="connect">
      <div className="footer-brand">
        <img src={require("./assets/me.jpg")} alt="Abdullah Asim" />
        <div>
          <h2>Let’s build the next title.</h2>
          <p>Open to game, XR, and systems work.</p>
        </div>
      </div>
      <div className="footer-contact">
        <a href="mailto:abdullah.asim.0807@gmail.com">abdullah.asim.0807@gmail.com</a>
        <a href="tel:+923490569480">+92-349-0569480</a>
      </div>
      <div className="footer-social">
        {socialLinks.map((social) => (
          <a
            key={social.link}
            href={social.link}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            <i className={social.className} />
          </a>
        ))}
      </div>
    </footer>
  );
}

export default App;
