import { CalendarDays, Instagram, Send, MessageCircle } from "lucide-react";
import Gallery, { Discord } from "@/components/gallery";
import { media } from "@/lib/media";
import { getActivity } from "@/lib/live";
import "./profile.css";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Bot,
  ChevronDown,
  CodeXml,
  FlaskConical,
  Flower2,
  Github,
  GraduationCap,
  Leaf,
  Linkedin,
  Mail,
  MapPin,
  Server,
  Trophy,
  Waves,
  type LucideIcon,
} from "lucide-react";
import Activity from "@/components/activity";
import Controls, { CopyEmail } from "@/components/controls";
import Signal from "@/components/signal";
import { SITE, projects, experience, type Project } from "@/lib/data";
export const revalidate = 300;
const booking = process.env.BOOKING_URL || "https://cal.com/ahqafcoder/30min";
const discord = process.env.DISCORD_ID;
function Call() {
  return (
    <a className="btn primary" href={booking} target="_blank" rel="noreferrer">
      <CalendarDays />
      Book a call
    </a>
  );
}

const marks: Record<string, LucideIcon> = {
  aquasense: Waves,
  minex: Bot,
  prep: BookOpen,
  healing: Flower2,
  cweb: Server,
  crop: Leaf,
  ez: CodeXml,
};

function ProjectEntry({ project: p, image }: { image?: string; project: Project }) {
  const Icon = marks[p.id] ?? CodeXml;
  const highlights: Record<string, string> = {
    aquasense: "SIH ’25 · Hardware winner",
    minex: "Robotics · Interactive 3D",
    prep: "EdTech · 7,000+ users",
    healing: "Client work · London",
  };
  const route = p.id === "aquasense" ? "#awards" : p.id === "minex" ? "/lab?model=minex" : p.live;
  const label = p.id === "aquasense" ? "View award" : p.id === "minex" ? "Inspect in 3D" : "Visit site";
  return (
    <article className="project-card" id={p.id}>
      <div className="preview">
        <div>
          <span>{highlights[p.id] ?? p.tools.split(" · ")[0]}</span>
          <Icon size={15} />
        </div>
        {image ? (
          <img alt={p.name + " preview"} loading="lazy" src={image} />
        ) : (
          <div className={"art " + p.id}>
            <Icon />
            <b>{p.name}</b>
          </div>
        )}
      </div>
      <div className="card-title">
        <strong>{p.name}</strong>
        {p.live && <span>Live</span>}
      </div>
      <p>{p.description}</p>
      <div className="project-actions">
        {route && (
          <a href={route}>
            {label} <ArrowUpRight size={14} />
          </a>
        )}
        {p.repo && (
          <a href={SITE.git + "/" + p.repo}>
            <Github size={14} /> Source
          </a>
        )}
      </div>
      <details className="row">
        <summary>
          Project details <ChevronDown size={16} />
        </summary>
        <div className="story">
          <p>{p.detail}</p>
          <p className="tools">{p.tools}</p>
          {p.id === "minex" && p.live && <a href={p.live}>Visit MineX</a>}
        </div>
      </details>
    </article>
  );
}

export default async function Home() {
  const [stats, images] = await Promise.all([getActivity(), media()]);
  const assets: Record<string, string> = { "experience/prep": "/portfolio/experience/prep.jpeg" };
  for (const key of [
    "experience/wtf",
    "experience/invertis",
    "projects/aquasense",
    "projects/minex",
    "projects/prep",
    "projects/healing",
    "projects/ez",
    "gallery/hackathon",
    "gallery/indipixel",
    "gallery/first-site",
    "gallery/docsmart",
  ])
    assets[key] = "/portfolio/" + key + ".webp";
  for (const [key, photo] of Object.entries(images)) assets[key] = photo.url;
  const captions: Record<string, string> = {
    "gallery/hackathon": "Hackathon day",
    "gallery/indipixel": "IndiPixel · Gaming community",
    "gallery/first-site": "An earlier portfolio",
    "gallery/docsmart": "DocSmart · Document search",
  };
  const gallery = Object.keys(assets)
    .filter((k) => k.startsWith("gallery/"))
    .map((k) => ({
      url: assets[k],
      caption: images[k]?.caption || captions[k] || k.slice(8).replaceAll("-", " "),
    }));
  const dynamicProjects = [...projects];
  const jobs = [...experience];
  for (const [key, { fields: f }] of Object.entries(images)) {
    if (!f) continue;
    const [group, id] = key.split("/");
    if (!id || !/^[a-z0-9-]+$/.test(id)) continue;
    if (group === "projects") {
      const index = dynamicProjects.findIndex((p) => p.id === id);
      const old = dynamicProjects[index];
      if (!old && !(f.name && f.description && f.detail && f.tools)) continue;
      const updated = {
        ...old,
        id,
        name: f.name || old.name,
        description: f.description || old.description,
        detail: f.detail || old.detail,
        tools: f.tools || old.tools,
        live: f.live?.startsWith("https://") ? f.live : old?.live,
        repo: f.repo || old?.repo,
      };
      if (old) dynamicProjects[index] = updated;
      else dynamicProjects.unshift(updated);
    }
    if (group === "experience") {
      const index = jobs.findIndex((job) => job.id === id);
      const old = jobs[index];
      if (!old && !(f.company && f.period && f.role && f.note && f.skills)) continue;
      const updated = {
        ...old,
        id,
        location: f.location || old?.location,
        company: f.company || old.company,
        role: f.role || old.role,
        tag: f.tag || old?.tag || "",
        period: f.period || old.period,
        note: f.note || old.note,
        extra: f.extra || old?.extra || "",
        skills: f.skills || old.skills,
        href: f.href?.startsWith("https://") ? f.href : old?.href,
      };
      if (old) jobs[index] = updated;
      else jobs.unshift(updated);
    }
  }
  const cards = dynamicProjects.map((p) => (
    <ProjectEntry key={p.id} project={p} image={assets["projects/" + p.id]} />
  ));

  return (
    <main className="shell" id="top">
      <Signal />
      <header className="profile ruled pad">
        <div className="avatar">
          <Image
            priority
            src={assets.profile || "/me.jpg"}
            unoptimized={!!assets.profile}
            alt="Ahqaf Ali"
            width={148}
            height={263}
            sizes="148px"
          />
        </div>
        <div className="identity">
          <h1>{SITE.name}</h1>
          <p>{SITE.role}</p>
        </div>
        <div className="corner">
          <Controls />
          <span className="location">
            <MapPin size={16} />
            {SITE.location}
          </span>
        </div>
      </header>
      <section className="intro ruled pad" aria-label="Introduction">
        <p>
          Hey, I’m Ahqaf. I run <a href="#prep">InvertisPrep</a>, a study platform for 7,000+ students,
          and build open-source tools at <a href={SITE.studio}>WTFBuilds</a>. I’m also starting a
          robotics society where students can learn by building autonomous robots for colleges and
          industry, from water-monitoring boats to mine rovers like{" "}
          <Link prefetch={false} href="/lab?model=minex">
            MineX
          </Link>
          .
        </p>
        <div className="buttons">
          <Call />
          <a className="btn" href={"mailto:" + SITE.email}>
            <Mail />
            Email me
          </a>
          <Link className="btn lab-btn" href="/lab" prefetch={false}>
            <FlaskConical />
            Explore lab
          </Link>
        </div>
        <h2 className="social-label">My socials</h2>
        <div className="socials">
          <a className="btn" href={SITE.git}>
            <Github />
            GitHub
          </a>
          <a className="btn" href={SITE.linkedin}>
            <Linkedin />
            LinkedIn
          </a>
          <a className="btn" href="https://x.com/ahqafali">
            <b>𝕏</b>Twitter
          </a>
          <a className="btn" href="https://instagram.com/ahqafali0403">
            <Instagram />
            Instagram
          </a>
          <a className="btn" href="https://t.me/ahqafali">
            <Send />
            Telegram
          </a>
          {discord ? (
            <a className="btn" href={"https://discord.com/users/" + discord}>
              <MessageCircle />
              Discord
            </a>
          ) : (
            <Discord />
          )}
        </div>
        <Activity {...stats} />
      </section>
      <section id="experience" className="ruled">
        <div className="section-title pad">
          <h2>Experience</h2>
        </div>
        {jobs.map((job, i) => (
          <details key={job.id} className="position pad" open={i === 0}>
            <summary>
              {assets["experience/" + job.id] ? (
                <img src={assets["experience/" + job.id]} loading="lazy" alt="" />
              ) : (
                <span aria-hidden="true" className={"company-mark " + job.id}>
                  {job.id === "itech" ? "IU" : job.id === "edu" ? "E" : "IP"}
                </span>
              )}
              <span className="company">
                <strong>{job.company}</strong>
                {job.tag && <small>{job.tag}</small>}
                <span>{job.role}</span>
              </span>
              <span className="period">{job.period}</span>
              <ChevronDown size={17} />
            </summary>
            {job.location && <p className="job-location">{job.location}</p>}
            {job.previous && (
              <div className="prior-role">
                <strong>{job.previous.role}</strong>
                <span>{job.previous.period}</span>
                <small>{job.previous.context}</small>
              </div>
            )}
            <ul>
              <li>{job.note}</li>
              {job.extra && <li>{job.extra}</li>}
              {job.points?.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="tags">
              {job.skills.split(" · ").map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
              {job.href && <a href={job.href}>Visit {job.company}</a>}
            </div>
          </details>
        ))}
        <div className="pad">
          <div className="study">
            <GraduationCap />
            <div>
              <strong>Invertis University</strong>
              <p>B.Tech in Computer Science Engineering · 2024–2028</p>
            </div>
          </div>
        </div>
      </section>
      <section id="work" className="ruled">
        <div className="section-title pad">
          <h2>Projects</h2>
          <span>{cards.length} builds</span>
        </div>
        <div className="project-grid">{cards.slice(0, 4)}</div>
        <details className="archive">
          <summary>
            More projects <ChevronDown size={16} />
          </summary>
          <div className="project-grid">{cards.slice(4)}</div>
        </details>
      </section>
      <Gallery items={gallery} />
      <section id="awards" className="ruled pad content">
        <h2>Recognition</h2>
        <article className="national-win">
          <div className="award-label">
            <Trophy size={17} /> National winner · Hardware
          </div>
          <h3>Smart India Hackathon 2025</h3>
          <p>
            Our team won <strong>₹1.5 lakh</strong> in the hardware track of India’s national hackathon
            for <a href="#aquasense">AquaSense</a>. Our autonomous floating robot surveys water for algae
            and measures microplastic and macroplastic pollution.
          </p>
          <p>
            I worked on autonomous navigation and the software that maps hyperspectral readings to points
            along the survey route.
          </p>
        </article>
        <ul className="awards">
          <li>
            <Trophy size={17} />
            <strong>
              Inverthon · <a href="#prep">InvertisPrep</a>
            </strong>
            <span>Winner · 2025</span>
          </li>
          <li>
            <Trophy size={17} />
            <strong>Techathon</strong>
            <span>Winner · 2024</span>
          </li>
        </ul>
        <p className="community">
          I’ve also co-hosted TEDx at Invertis University, helped organize the INSPIRE Science Bootcamp
          and joined the Google Developer Group in New Delhi.
        </p>
      </section>
      <footer id="contact" className="ruled pad">
        <h2>Get in touch</h2>
        <div className="reach">
          <div>
            <p>I’m open to full-time roles, freelance projects and remote collaborations.</p>
            <div className="email">
              <a href={"mailto:" + SITE.email}>{SITE.email}</a>
              <CopyEmail />
            </div>
          </div>
          <div className="reach-buttons">
            <Call />
            <a href={"mailto:" + SITE.email} className="btn">
              <Mail />
              Email me
            </a>
          </div>
        </div>
        <div className="foot-links">
          <a href={SITE.git}>GitHub</a>
          <a href={SITE.linkedin}>LinkedIn</a>
          <a href="https://t.me/ahqafali">Telegram</a>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </main>
  );
}
