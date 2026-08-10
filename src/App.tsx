import "./styles.css";
const currentProjects = [
  {
    number: "01",
    title: "Medical Device Lifecycle Manager",
    eyebrow: "Full-stack portfolio project",
    description:
      "ระบบสาธิต workflow การลงทะเบียน ตรวจสอบ บำรุงรักษา ซ่อม และออกรายงานเครื่องมือแพทย์ โดยใช้ข้อมูลจำลองทั้งหมดเพื่อให้ทดลองใช้งานได้อย่างปลอดภัย",
    tags: ["React", "TypeScript", "Vite", "Biomedical workflow"],
    href: "https://github.com/Natchapoom2548/IPM-System-Portfolio",
    linkLabel: "View repository",
  },
  {
    number: "02",
    title: "KruLens AI",
    eyebrow: "Education technology concept",
    description:
      "แนวคิดผู้ช่วยครูที่ช่วยมองเห็นความต้องการของผู้เรียนจากข้อมูลในชั้นเรียน และลดเวลาที่ใช้เตรียมเนื้อหาหรือวิเคราะห์ผลการเรียน",
    tags: ["AI-assisted", "Research", "UX workflow"],
  },
  {
    number: "03",
    title: "Smart Hydrogel Pressure Pad",
    eyebrow: "Biomedical engineering prototype",
    description:
      "ต้นแบบแผ่นรองไฮโดรเจลร่วมกับเซนเซอร์แรงกด สำหรับติดตามความเสี่ยงแผลกดทับและช่วยกำหนดเวลาพลิกตัวผู้ป่วยตามระดับความเสี่ยง",
    tags: ["ESP32", "Pressure sensing", "Hydrogel", "Risk analysis"],
  },
];

const pastProjects = [
  {
    year: "2023",
    title: "Aloe Vera, Betel Leaf & Clove Skin-care Study",
    result: "Silver Medal — International competition",
    detail: "ศึกษาประสิทธิภาพของเจลว่านหางจระเข้ที่ผสมสารสกัดจากใบพลูและกานพลูเพื่อการดูแลผิว",
  },
  {
    year: "2023",
    title: "Smoke Detector in an Automatic School Building",
    result: "Silver Medal — International competition",
    detail: "แนวคิดระบบตรวจจับควันในอาคารเรียนอัตโนมัติ เพื่อเพิ่มความรวดเร็วในการตรวจพบความเสี่ยง",
  },
  {
    year: "2023",
    title: "Automatic Toilet Smoke Detector",
    result: "Bronze Medal — International competition",
    detail: "ต้นแบบตรวจจับควันในห้องน้ำที่พัฒนาจากปัญหาใกล้ตัวในโรงเรียน",
  },
  {
    year: "2022",
    title: "Web Application & Software Project",
    result: "Provincial awards — Phatthalung",
    detail: "แข่งขันการสร้างเว็บแอปพลิเคชันและโครงงานคอมพิวเตอร์ประเภทซอฟต์แวร์ในระดับจังหวัด",
  },
];

const skills = [
  "Biomedical Engineering",
  "Medical-device workflow",
  "React & TypeScript",
  "HTML, CSS & JavaScript",
  "Supabase",
  "GitHub & Vercel",
  "ESP32 prototyping",
  "Research communication",
];

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <main>
      <header className="nav-shell">
        <a className="wordmark" href="#top" aria-label="กลับไปด้านบน">
          NC<span>.</span>
        </a>
        <nav aria-label="เมนูหลัก">
          <a href="#work">Work</a>
          <a href="#story">Story</a>
          <a href="#awards">Awards</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-kicker">
          <span className="status-dot" />
          Biomedical engineering student · Bangkok, Thailand
        </div>
        <h1>
          I build practical tools at the intersection of
          <em> healthcare and technology.</em>
        </h1>
        <div className="hero-bottom">
          <p>
            ผมชื่อณัชภูมิ ช่วยทอง นักศึกษาวิศวกรรมชีวการแพทย์ที่สนใจการนำซอฟต์แวร์
            เซนเซอร์ และการออกแบบระบบมาแก้ปัญหาในงานสุขภาพ
          </p>
          <a className="round-link" href="#work" aria-label="ดูผลงาน">
            ↓
          </a>
        </div>
        <div className="hero-rule" />
        <p className="hero-index">PORTFOLIO / 2026</p>
      </section>

      <section className="section" id="work">
        <div className="section-heading">
          <p>Selected work</p>
          <h2>Projects I&apos;m building now</h2>
        </div>
        <div className="project-grid">
          {currentProjects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-topline">
                <span>{project.number}</span>
                <span>{project.eyebrow}</span>
              </div>
              <div className={`project-visual visual-${project.number}`} aria-hidden="true">
                <span className="visual-label">{project.title}</span>
                <span className="visual-mark">{project.number}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="tag-list" aria-label="เทคโนโลยีที่ใช้">
                {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              {project.href ? (
                <a className="text-link" href={project.href} target="_blank" rel="noreferrer">
                  {project.linkLabel} <ArrowIcon />
                </a>
              ) : (
                <span className="project-state">In development</span>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="story-section" id="story">
        <div className="story-number">10</div>
        <div className="story-copy">
          <p className="overline">Hospital experience</p>
          <h2>Ten days that made healthcare feel real.</h2>
          <p>
            การฝึกประสบการณ์ที่โรงพยาบาลควนขนุนทำให้ผมได้เห็นการทำงานจริงตั้งแต่ ER,
            OPD และหอผู้ป่วย ไปจนถึง LAB, ANC และเภสัชกรรม ผมได้เรียนรู้ว่าระบบที่ดี
            ต้องช่วยให้บุคลากรทำงานได้เร็วขึ้น โดยไม่เพิ่มภาระและไม่ลดความปลอดภัยของผู้ป่วย
          </p>
          <blockquote>
            “ประสบการณ์ครั้งนั้นเปลี่ยนความสนใจเรื่องเทคโนโลยี ให้กลายเป็นเป้าหมายในการสร้างเครื่องมือที่ใช้ได้จริงในงานสุขภาพ”
          </blockquote>
        </div>
      </section>

      <section className="section awards-section" id="awards">
        <div className="section-heading">
          <p>Selected archive</p>
          <h2>Earlier work & recognition</h2>
        </div>
        <div className="award-list">
          {pastProjects.map((project) => (
            <article className="award-row" key={project.title}>
              <span className="award-year">{project.year}</span>
              <div>
                <h3>{project.title}</h3>
                <p>{project.detail}</p>
              </div>
              <strong>{project.result}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="skills-section">
        <div>
          <p className="overline">What I work with</p>
          <h2>Engineering mindset,<br />human context.</h2>
        </div>
        <ul>
          {skills.map((skill, index) => (
            <li key={skill}><span>{String(index + 1).padStart(2, "0")}</span>{skill}</li>
          ))}
        </ul>
      </section>

      <footer id="contact">
        <p className="overline">Let&apos;s build something useful</p>
        <h2>Interested in healthcare,<br />technology, or research?</h2>
        <a className="footer-link" href="https://github.com/Natchapoom2548" target="_blank" rel="noreferrer">
          Find me on GitHub <ArrowIcon />
        </a>
        <div className="footer-bottom">
          <span>ณัชภูมิ ช่วยทอง</span>
          <span>Biomedical Engineering · KMUTNB</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
