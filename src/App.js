import "./App.css";
import React, { useState, useRef, useEffect } from "react";
import { LanguageProvider, useLanguage } from "./i18n/LanguageContext";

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

const experienceMeta = [
  { id: "eleviobiz", company: "ElevioBiz", image: require("./assets/eleviobiz.webp"), current: true },
  { id: "hayaland", company: "Hayaland Inc.", image: require("./assets/hayaland.jpeg"), current: true },
  { id: "texinity", company: "Texinity SMC Pvt. Ltd.", image: require("./assets/texinity.jpg") },
  { id: "mhfl", company: "M.H.F.L Studios", image: require("./assets/mhfl.jpg") },
  { id: "simp", company: "Simp Studios", image: require("./assets/simpstudios.png") },
  { id: "tpp", company: "The Pro Programmer", image: require("./assets/theproprogrammer.png") },
];

const projectMeta = [
  {
    id: "metaFrontier",
    thumbnail: require("./assets/projects/metafrontier.jpg"),
    trailer: require("./assets/projects/metafrontier.mp4"),
    link: "https://x.com/xmeta_frontier",
  },
  {
    id: "exeArena",
    thumbnail: require("./assets/projects/exearena.jpg"),
    trailer: require("./assets/projects/EXEArena.mp4"),
    link: "https://exearena.com/en",
  },
  {
    id: "drift",
    thumbnail: require("./assets/projects/drift.png"),
    trailer: require("./assets/projects/drift.mp4"),
    link: "https://play.google.com/store/apps/details?id=com.MHFLStudios.DriftLegends&hl=en_US",
  },
  {
    id: "fruitSlice",
    thumbnail: require("./assets/projects/fruit1.jpg"),
    trailer: require("./assets/projects/fruit1.mp4"),
    link: "",
    discontinued: true,
  },
  {
    id: "megaMerge",
    thumbnail: require("./assets/projects/fruit2.jpg"),
    link: "",
    discontinued: true,
  },
  {
    id: "shapeBlast",
    thumbnail: require("./assets/projects/numbergame.jpg"),
    link: "https://play.google.com/store/apps/details?id=com.MHFLStudios.NumberGame&hl=en_US",
  },
  {
    id: "escubar",
    thumbnail: require("./assets/projects/escubar.png"),
    link: "https://play.google.com/store/apps/details?id=com.theproprogrammer.Escubar&hl=en_US",
  },
  {
    id: "undisclosed",
    thumbnail: require("./assets/projects/confidential.jpg"),
    link: "",
    confidential: true,
  },
];

const skillMeta = [
  {
    id: "languages",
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
    id: "tools",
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
    id: "frameworks",
    chips: [
      { name: "Unity Cloud SDK", classname: "fa-brands fa-unity" },
      { name: "Photon", classname: "photon" },
      { name: "Firebase", classname: "firebase" },
      { name: "AdMob", classname: "admob" },
      { nameKey: "aws", name: "Amazon Web Services", classname: "fa-brands fa-aws" },
      { name: "Azure PlayFab", classname: "azure" },
      { name: "Play Games API", classname: "games" },
      { name: "VR SDK", classname: "vr" },
      { name: "AR SDK", classname: "ar" },
      { nameKey: "restEmr", name: "REST / EMR APIs", classname: "fa-solid fa-server" },
    ],
  },
  {
    id: "specialisations",
    chips: [
      { nameKey: "hipaa", name: "HIPAA Compliance", classname: "fa-solid fa-shield-halved" },
      { nameKey: "voiceAi", name: "Voice AI Agents", classname: "fa-solid fa-microphone" },
      { nameKey: "blockchain", name: "Blockchain / Crypto Wallets", classname: "fa-brands fa-bitcoin" },
      { nameKey: "agile", name: "Agile Leadership", classname: "fa-solid fa-users" },
      { nameKey: "dataDriven", name: "Data-Driven Design", classname: "fa-solid fa-chart-line" },
    ],
  },
];

const recommendationMeta = [
  { id: "hammad", name: "Hammad Saeedi" },
  { id: "rida", name: "Rida-e-Noor Gilani" },
  { id: "abdul", name: "Abdul Durrani" },
  { id: "saad", name: "Saad Zafar" },
];

const LINKEDIN_RECOMMENDATIONS =
  "https://www.linkedin.com/in/abdullah-asim-2004/details/recommendations/";

function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}

function AppShell() {
  const { t } = useLanguage();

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
        {t.resumeFab}
      </a>
    </div>
  );
}

function LanguageSelect() {
  const { lang, setLang, t } = useLanguage();

  return (
    <label className="lang-select">
      <span className="sr-only">{t.language}</span>
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value)}
        aria-label={t.language}
      >
        <option value="en">English</option>
        <option value="ja">日本語</option>
      </select>
    </label>
  );
}

function Hero() {
  const { t } = useLanguage();
  const videoRef = useRef(null);
  const featured = projectMeta[0];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {});
  }, []);

  const stats = [
    { amount: getYearsOfExperience(), description: t.stats.years },
    { amount: "30+", description: t.stats.clients },
    { amount: "8+", description: t.stats.store },
  ];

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
          poster={featured.thumbnail}
        >
          <source src={featured.trailer} type="video/mp4" />
        </video>
        <div className="hero-scrim" />
      </div>

      <nav className="hero-nav">
        <span className="nav-mark">AA</span>
        <div className="nav-links">
          <a href="#projects">{t.nav.projects}</a>
          <a href="#experience">{t.nav.experience}</a>
          <a href="#connect">{t.nav.connect}</a>
          <LanguageSelect />
        </div>
      </nav>

      <div className="hero-content">
        <p className="hero-kana">アブドラ・アシム</p>
        <h1 className="hero-name">Abdullah Asim</h1>
        <p className="hero-line">{t.hero.line}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">
            {t.hero.viewWork}
          </a>
          <a
            className="btn btn-ghost"
            href="/Resume.pdf"
            download="Abdullah Asim Game Developer Resume.pdf"
          >
            {t.hero.resume}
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
  const { t } = useLanguage();

  return (
    <section className="section projects" id="projects">
      <div className="section-head">
        <h2>{t.projects.title}</h2>
        <p>{t.projects.subtitle}</p>
      </div>
      <div className="projects-showcase">
        {projectMeta.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            copy={t.projects.items[project.id]}
            index={index}
            featured={index === 0}
            labels={t.projects}
          />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, copy, featured, index, labels }) {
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
        {project.trailer && <span className="project-media-cue">{labels.trailer}</span>}
      </div>
      <div className="project-copy">
        <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
        <h3>{project.confidential ? <em>{copy.title}</em> : copy.title}</h3>
        <p>{copy.description}</p>
        {copy.tags?.length > 0 && (
          <ul className="project-tags">
            {copy.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
        {project.link ? (
          <span className="project-cta">{labels.open}</span>
        ) : project.discontinued ? (
          <span className="project-cta muted">{labels.discontinued}</span>
        ) : project.confidential ? (
          <span className="project-cta muted">{labels.confidential}</span>
        ) : null}
      </div>
    </article>
  );
}

function ExperienceList() {
  const { t } = useLanguage();

  return (
    <section className="section experience" id="experience">
      <div className="section-head">
        <h2>{t.experience.title}</h2>
        <p>{t.experience.subtitle}</p>
      </div>
      <div className="experience-list">
        {experienceMeta.map((exp) => {
          const copy = t.experience.items[exp.id];
          return (
            <article className={`experience-row ${exp.current ? "current" : ""}`} key={exp.id}>
              <img src={exp.image} alt="" className="experience-logo" />
              <div className="experience-body">
                <div className="experience-top">
                  <div>
                    <h3>{exp.company}</h3>
                    <p className="experience-role">{copy.position}</p>
                    {(copy.location || copy.capacity) && (
                      <p className="experience-place">
                        {copy.location}
                        {copy.location && copy.capacity ? " · " : ""}
                        {copy.capacity}
                      </p>
                    )}
                  </div>
                  <p className="experience-duration">
                    {copy.duration.split(" ").map((word, i) =>
                      word === "Current" || word === "現在" ? (
                        <span key={i} className="live">
                          {t.experience.current}{" "}
                        </span>
                      ) : (
                        <span key={i}>{word} </span>
                      )
                    )}
                  </p>
                </div>
                <ul className="experience-points">
                  {copy.description.map((desc, i) => (
                    <li key={i} dangerouslySetInnerHTML={{ __html: desc }} />
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Education() {
  const { t } = useLanguage();

  return (
    <section className="section education">
      <div className="section-head">
        <h2>{t.education.title}</h2>
      </div>
      <article className="education-row">
        <img src={require("./assets/comsats.png")} alt="" className="experience-logo" />
        <div>
          <h3>{t.education.degree}</h3>
          <p className="experience-role">
            {t.education.school} · {t.education.location}
          </p>
          <p className="experience-duration">{t.education.duration}</p>
        </div>
      </article>
    </section>
  );
}

function Skills() {
  const { t } = useLanguage();

  return (
    <section className="section skills">
      <div className="section-head">
        <h2>{t.skills.title}</h2>
        <p>{t.skills.subtitle}</p>
      </div>
      {skillMeta.map((skillCategory) => (
        <div className="skill-block" key={skillCategory.id}>
          <h3>{t.skills.categories[skillCategory.id]}</h3>
          <div className="skill-list">
            {skillCategory.chips.map((skill) => (
              <span className="skill-chip" key={skill.nameKey || skill.name}>
                <i className={skill.classname} aria-hidden="true" />
                <span>
                  {skill.nameKey ? t.skills.chips[skill.nameKey] : skill.name}
                </span>
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

function RecommendationCard({ rec, onOpen, viewLabel }) {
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
      <span className="rec-link">{viewLabel}</span>
    </article>
  );
}

function Recommendations() {
  const { t, lang } = useLanguage();

  const openLinkedIn = () => {
    window.open(LINKEDIN_RECOMMENDATIONS, "_blank", "noopener,noreferrer");
  };

  const recommendations = recommendationMeta.map((meta) => ({
    ...meta,
    ...t.recommendations.items[meta.id],
  }));

  const loopedForward = [...recommendations, ...recommendations];
  const loopedReverse = [
    ...[...recommendations].reverse(),
    ...[...recommendations].reverse(),
  ];

  return (
    <section className="section recommendations" key={lang}>
      <div className="section-head">
        <h2>{t.recommendations.title}</h2>
        <p>{t.recommendations.subtitle}</p>
      </div>
      <div className="rec-marquee-stack">
        <div className="rec-marquee">
          <div className="rec-track">
            {loopedForward.map((rec, index) => (
              <RecommendationCard
                key={`${rec.name}-fwd-${index}`}
                rec={rec}
                onOpen={openLinkedIn}
                viewLabel={t.recommendations.viewLinkedIn}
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
                viewLabel={t.recommendations.viewLinkedIn}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer" id="connect">
      <div className="footer-brand">
        <img src={require("./assets/me.jpg")} alt="Abdullah Asim" />
        <div>
          <h2>{t.footer.title}</h2>
          <p>{t.footer.subtitle}</p>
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
