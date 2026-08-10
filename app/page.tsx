const currentProjects = [
  {
    number: "01",
    title: "IPM System",
    eyebrow: "Completed healthcare software project",
    projectType: "Solo project",
    description:
      "เว็บแอปสำหรับจัดการข้อมูลการซ่อมเครื่องมือในค่ายอาสา เปลี่ยนจากเอกสารเขียนมือให้เป็นแบบฟอร์มดิจิทัลและ workflow ที่แต่ละฝ่ายใช้งานร่วมกันได้อย่างเป็นระบบ",
    problem: "ลดปัญหาลายมืออ่านยาก ความน่าเชื่อถือของเอกสาร ขั้นตอนงานที่กระจัดกระจาย และการต้องตามหาเอกสารเมื่อข้อมูลเครื่องมือบางรายการผิดพลาด",
    role: "ออกแบบและพัฒนาระบบทั้งหมดด้วยตนเอง ตั้งแต่การวิเคราะห์ปัญหาหน้างาน ออกแบบ workflow และหน้าจอ ไปจนถึงฐานข้อมูล การทดสอบ และการเผยแพร่ระบบ",
    outcome: "แต่ละฝ่ายสามารถกรอก ตรวจสอบ และจัดการข้อมูลเฉพาะงานของตนได้ในระบบเดียว ช่วยให้ติดตามข้อมูลย้อนหลังและแก้ไขรายการที่ผิดพลาดได้สะดวกขึ้น",
    tags: ["React", "TypeScript", "Supabase", "Vercel", "GitHub"],
    image: "/assets/ipm-system-preview.svg",
    imageAlt: "ภาพตัวอย่างหน้าเว็บไซต์ IPM System สำหรับจัดการข้อมูลเครื่องมือทางการแพทย์",
    href: "https://ipm-system-portfolio.vercel.app",
    linkLabel: "View live project",
    secondaryHref: "https://github.com/Natchapoom2548/IPM-System-Portfolio",
    secondaryLabel: "View source code",
    state: "Completed",
  },
  {
    number: "02",
    title: "Aloe Vera, Betel Leaf & Clove Skin-care Study",
    eyebrow: "Award-winning research",
    projectType: "Team project",
    description:
      "โครงงานพัฒนาสูตรเจลจากว่านหางจระเข้ ใบพลู และกานพลู เพื่อเป็นอีกทางเลือกสำหรับการดูแลผิวไหม้หรือระคายเคือง พร้อมประเมินความพึงพอใจของผู้ทดลองใช้ 30 คน",
    problem: "มองหาทางเลือกจากสารสกัดธรรมชาติสำหรับการดูแลผิว โดยใช้ว่านหางจระเข้เป็นส่วนประกอบหลักและศึกษาการเสริมด้วยใบพลูกับกานพลู",
    role: "รวบรวม คัดเลือก และเรียบเรียงข้อมูลที่เกี่ยวข้อง ก่อนพัฒนาเนื้อหาให้เป็นโครงงานฉบับสมบูรณ์",
    outcome: "พัฒนาต้นแบบ ส่งเข้าประกวด และได้รับรางวัล Silver Medal จาก WYIIA 2023",
    tags: ["Experimental research", "Natural extracts", "User study", "WYIIA 2023"],
    image: "/assets/award-skin-silver.webp",
    imageAlt: "ประกาศรางวัลเหรียญเงินของโครงงานวิจัยเจลว่านหางจระเข้ ใบพลู และกานพลู",
    state: "Silver Medal · WYIIA 2023",
  },
  {
    number: "03",
    title: "Automated School Smoke Detector",
    eyebrow: "Award-winning embedded system",
    projectType: "Team project",
    subtitle: "School restroom cigarette-smoke detection & LINE alert system",
    description:
      "ระบบต้นแบบตรวจจับควันบุหรี่ในบริเวณห้องน้ำโรงเรียนด้วย NodeMCU พร้อมส่งการแจ้งเตือนผ่าน LINE Official Account ให้ผู้รับผิดชอบทราบ",
    problem: "ช่วยให้ครูและบุคลากรตรวจพบกรณีนักเรียนแอบสูบบุหรี่ในห้องน้ำ ซึ่งเป็นพื้นที่ที่ไม่สามารถเฝ้าดูได้ตลอดเวลา",
    role: "ร่วมคิดแนวคิดและออกแบบระบบ เขียนโปรแกรมควบคุมการทำงาน และทดสอบต้นแบบให้สามารถตรวจจับและแจ้งเตือนได้จริง",
    outcome: "ต้นแบบตรวจจับควันได้จริงและส่งข้อความแจ้งเตือนผ่าน LINE Official Account พร้อมได้รับรางวัลตามเกียรติบัตร",
    tags: ["NodeMCU V3", "Smoke sensor", "LINE Official Account", "Embedded system"],
    image: "/assets/smoke-team.webp",
    imageAlt: "ทีมพัฒนาโครงงานระบบตรวจจับควันในอาคารเรียน",
    href: "#smoke-research",
    linkLabel: "View case study",
  },
  {
    number: "04",
    title: "Web Applications Competition",
    eyebrow: "Provincial competition · Silver Medal",
    projectType: "Team project",
    description:
      "ผลงานการแข่งขันการสร้าง Web Applications ในงานเปิดโลกการศึกษา สร้างปัญญาเด็กพัทลุง ครั้งที่ 16 ซึ่งได้รับรางวัลรองชนะเลิศอันดับ 2 ระดับเหรียญเงิน",
    role: "ออกแบบและพัฒนาเว็บไซต์ด้วย Adobe Dreamweaver ตามโจทย์การแข่งขัน ตั้งแต่การวางโครงสร้างหน้าเว็บจนเป็นผลงานที่ใช้งานได้",
    tags: ["Web application", "UI development", "Teamwork", "Provincial competition"],
    image: "/assets/award-web-applications-silver.webp",
    imageAlt: "เกียรติบัตรรางวัลรองชนะเลิศอันดับ 2 ระดับเหรียญเงิน การแข่งขันการสร้าง Web Applications",
    imageFit: "contain",
    state: "2nd Runner-up · Silver Medal · 2022",
  },
  {
    number: "05",
    title: "Computer Software Project Competition",
    eyebrow: "Provincial competition · Gold Medal",
    projectType: "Team project",
    description:
      "ผลงานประกวดโครงงานคอมพิวเตอร์ประเภทซอฟต์แวร์ ในงานเปิดโลกการศึกษา สร้างปัญญาเด็กพัทลุง ครั้งที่ 17 ซึ่งได้รับรางวัลรองชนะเลิศอันดับ 2 ระดับเหรียญทอง",
    tags: ["Software project", "System design", "Teamwork", "Provincial competition"],
    image: "/assets/award-software-project-gold.webp",
    imageAlt: "เกียรติบัตรรางวัลรองชนะเลิศอันดับ 2 ระดับเหรียญทอง การประกวดโครงงานคอมพิวเตอร์ประเภทซอฟต์แวร์",
    imageFit: "contain",
    state: "2nd Runner-up · Gold Medal · 2022",
  },
];

const pastProjects = [
  {
    year: "2023",
    title: "Aloe Vera, Betel Leaf & Clove Skin-care Study",
    result: "Silver Medal — International competition",
    detail: "พัฒนาสูตรเจลว่านหางจระเข้ผสมน้ำใบพลูและสารสกัดกานพลู พร้อมประเมินความพึงพอใจของผู้ทดลองใช้",
  },
  {
    year: "2023",
    title: "Smoke Detector in an Automatic School Building",
    result: "Silver Medal — International competition",
    detail: "ต้นแบบตรวจจับควันบุหรี่ในห้องน้ำโรงเรียนและส่งข้อความแจ้งเตือนผ่าน LINE Official Account",
  },
  {
    year: "2022",
    title: "Web Applications Competition",
    result: "2nd Runner-up · Silver Medal",
    detail: "การแข่งขันการสร้าง Web Applications ในงานเปิดโลกการศึกษา สร้างปัญญาเด็กพัทลุง ครั้งที่ 16 ระหว่างวันที่ 13–14 กันยายน 2565 จังหวัดพัทลุง",
  },
  {
    year: "2022",
    title: "Computer Software Project Competition",
    result: "2nd Runner-up · Gold Medal",
    detail: "การแข่งขันประกวดโครงงานคอมพิวเตอร์ประเภทซอฟต์แวร์ ในงานเปิดโลกการศึกษา สร้างปัญญาเด็กพัทลุง ครั้งที่ 17 ระหว่างวันที่ 13–14 กันยายน 2565 จังหวัดพัทลุง",
  },
];

const skillGroups = [
  { title: "Software", skills: "HTML · CSS · JavaScript · React · TypeScript · Flutter" },
  { title: "Hardware & Embedded", skills: "ESP32 · Arduino IDE" },
  { title: "Database & Deployment", skills: "Supabase · GitHub · Vercel" },
  { title: "Design & Engineering", skills: "Canva · SolidWorks · Adobe Dreamweaver" },
  { title: "Research", skills: "Literature review · Data collection · Data synthesis" },
];

const careerInterests = [
  "Hospital software development",
  "Biomedical engineering in public health",
  "Cybersecurity",
  "Medical device manufacturing",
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
          <a href="#profile">Profile</a>
          <a href="#smoke-research">Research</a>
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
          Biomedical engineering
          <em> student portfolio.</em>
        </h1>
        <div className="hero-bottom">
          <p>
            ผมนายณัชภูมิ ช่วยทอง นักศึกษาวิศวกรรมชีวการแพทย์ มจพ. สนใจนำซอฟต์แวร์
            เซ็นเซอร์ และปัญหาที่พบจากงานจริงมาออกแบบระบบที่เรียบง่าย ใช้งานสะดวก
            และช่วยลดภาระของบุคลากรทางการแพทย์
          </p>
          <div className="hero-identity">
            <figure className="hero-portrait">
              <img src="/assets/natchapoom-portrait.jpeg" alt="ณัชภูมิ ช่วยทอง เจ้าของ Portfolio" />
              <figcaption>Natchapoom Chuaythong · Portfolio owner</figcaption>
            </figure>
            <a className="round-link" href="#work" aria-label="ดูผลงาน">
              ↓
            </a>
          </div>
        </div>
        <div className="hero-rule" />
        <p className="hero-index">PORTFOLIO / 2026</p>
      </section>

      <section className="profile-strip" id="profile">
        <div className="education-block">
          <p className="overline">Education</p>
          <h2>Biomedical Engineering</h2>
          <p>นักศึกษาชั้นปีที่ 3 · King Mongkut&apos;s University of Technology North Bangkok</p>
          <strong>Expected graduation · 2028 (พ.ศ. 2571)</strong>
        </div>
        <div className="interest-block">
          <p className="overline">Career interests</p>
          <ul>
            {careerInterests.map((interest) => <li key={interest}>{interest}</li>)}
          </ul>
        </div>
      </section>

      <section className="section" id="work">
        <div className="section-heading">
          <p>Project portfolio</p>
          <h2>Projects & competition results</h2>
        </div>
        <div className="project-grid">
          {currentProjects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-topline">
                <span>{project.number}</span>
                <span>{project.eyebrow}</span>
              </div>
              <span className="project-type">{project.projectType}</span>
              {project.image ? (
                <div className={`project-visual project-photo ${project.imageFit === "contain" ? "project-photo-contain" : ""}`}>
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    style={{ objectFit: project.imageFit === "contain" ? "contain" : "cover" }}
                  />
                </div>
              ) : (
                <div className={`project-visual visual-${project.number}`} aria-hidden="true">
                  <span className="visual-label">{project.title}</span>
                  <span className="visual-mark">{project.number}</span>
                </div>
              )}
              <h3>{project.title}</h3>
              {project.subtitle ? <p className="project-subtitle">{project.subtitle}</p> : null}
              <p>{project.description}</p>
              {project.problem ? (
                <div className="project-problem">
                  <span>Problem / Purpose</span>
                  <p>{project.problem}</p>
                </div>
              ) : null}
              {project.role ? (
                <div className="project-role">
                  <span>My role</span>
                  <p>{project.role}</p>
                </div>
              ) : null}
              {project.outcome ? (
                <div className="project-outcome">
                  <span>Outcome</span>
                  <p>{project.outcome}</p>
                </div>
              ) : null}
              <ul className="tag-list" aria-label="เทคโนโลยีที่ใช้">
                {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              {project.href ? (
                <div className="project-actions">
                  {project.state ? <span className="project-state">{project.state}</span> : null}
                  <div className="project-links">
                    {project.secondaryHref ? (
                      <a className="text-link" href={project.secondaryHref} target="_blank" rel="noreferrer">
                        {project.secondaryLabel} <ArrowIcon />
                      </a>
                    ) : null}
                    <a
                      className="text-link"
                      href={project.href}
                      target={project.href.startsWith("#") ? undefined : "_blank"}
                      rel={project.href.startsWith("#") ? undefined : "noreferrer"}
                    >
                      {project.linkLabel} <ArrowIcon />
                    </a>
                  </div>
                </div>
              ) : (
                <span className="project-state">{project.state ?? "In development"}</span>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="research-section" id="smoke-research">
        <div className="research-hero">
          <div>
            <p className="overline">Embedded system project · 2023</p>
            <h2>Smoke detector in an automated school building</h2>
            <p className="research-subtitle">School restroom cigarette-smoke detection & LINE alert system</p>
          </div>
          <p>
            โครงงานนี้เริ่มจากปัญหานักเรียนแอบสูบบุหรี่ในห้องน้ำ ซึ่งเป็นพื้นที่ที่ครูและบุคลากร
            ไม่สามารถเฝ้าดูได้ตลอดเวลา ทีมจึงพัฒนาต้นแบบตรวจจับควันและส่งข้อความแจ้งเตือน
            ไปยัง LINE Official Account ของผู้รับผิดชอบ
          </p>
        </div>

        <div className="research-image-wide">
          <img src="/assets/smoke-team.webp" alt="สมาชิกทีมโครงงาน Smoke detector in an automated school building" />
        </div>

        <div className="research-facts">
          <article>
            <span>01 / Problem</span>
            <h3>ตรวจพบในพื้นที่เฝ้าระวังยาก</h3>
            <p>ช่วยให้ผู้รับผิดชอบรับรู้กรณีมีควันบุหรี่ในห้องน้ำ โดยไม่ต้องเฝ้าพื้นที่ตลอดเวลา</p>
          </article>
          <article>
            <span>02 / System</span>
            <h3>Sensor → NodeMCU → LINE</h3>
            <p>ใช้เซนเซอร์ควันส่งค่าเข้าสู่ NodeMCU V3 เพื่อประมวลผลและส่งข้อความแจ้งเตือนผ่าน LINE Official Account</p>
          </article>
          <article>
            <span>03 / Result</span>
            <h3>ต้นแบบตอบสนองได้จริง</h3>
            <p>การทดลองของทีมพบว่าระบบสามารถตรวจจับควันและส่งข้อความแจ้งเตือนได้ โดยใช้เวลาส่งข้อมูลประมาณ 2–5 วินาทีในการทดสอบส่วนใหญ่</p>
          </article>
        </div>

        <div className="research-process">
          <figure>
            <img src="/assets/smoke-prototype.webp" alt="ต้นแบบระบบตรวจจับควันที่ใช้แผงโซลาร์เซลล์และวงจรควบคุม" />
            <figcaption>Prototype — อุปกรณ์ตรวจจับและชุดจ่ายพลังงาน</figcaption>
          </figure>
          <figure>
            <img src="/assets/smoke-build.webp" alt="สมาชิกทีมระหว่างประกอบและทดสอบต้นแบบ" />
            <figcaption>Process — การประกอบวงจรและทดสอบร่วมกัน</figcaption>
          </figure>
        </div>

        <div className="research-recognition">
          <span>Recognition</span>
          <strong>Silver Medal · World Youth Invention and Innovation Award 2023</strong>
          <p>ผลงานนี้แสดงให้เห็นประสบการณ์ด้านการระบุปัญหา การสร้างต้นแบบ embedded system การทดสอบ และการนำเสนอผลงานในระดับนานาชาติ</p>
        </div>
      </section>

      <section className="story-section" id="story">
        <div className="story-number">10</div>
        <div className="story-copy">
          <p className="overline">10-day hospital experience</p>
          <h2>Hospital observation and learning experience.</h2>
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
          <p>Awards archive</p>
          <h2>Competition results & certificates</h2>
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
        <div className="certificate-gallery" aria-label="หลักฐานรางวัลและเกียรติบัตร">
          <figure>
            <img src="/assets/certificate-silver-medal.webp" alt="เกียรติบัตร Silver Medal จาก World Youth Invention and Innovation Award 2023" />
            <figcaption>Official certificate · Silver Medal, WYIIA 2023</figcaption>
          </figure>
          <figure>
            <img src="/assets/award-smoke-silver.webp" alt="ประกาศรางวัลเหรียญเงินของโครงงานระบบตรวจจับควันในอาคารเรียน" />
            <figcaption>Automated School Smoke Detector · Silver Medal</figcaption>
          </figure>
          <figure>
            <img src="/assets/award-skin-silver.webp" alt="ประกาศรางวัลเหรียญเงินของโครงงานเจลว่านหางจระเข้ ใบพลู และกานพลู" />
            <figcaption>Skin-care Research · Silver Medal</figcaption>
          </figure>
          <figure>
            <img src="/assets/award-web-applications-silver.webp" alt="เกียรติบัตรรางวัลรองชนะเลิศอันดับ 2 ระดับเหรียญเงิน การแข่งขันการสร้าง Web Applications ปี 2022" />
            <figcaption>Web Applications Competition · Silver Medal, 2022</figcaption>
          </figure>
          <figure>
            <img src="/assets/award-software-project-gold.webp" alt="เกียรติบัตรรางวัลรองชนะเลิศอันดับ 2 ระดับเหรียญทอง การประกวดโครงงานคอมพิวเตอร์ประเภทซอฟต์แวร์ ปี 2022" />
            <figcaption>Computer Software Project · Gold Medal, 2022</figcaption>
          </figure>
        </div>
      </section>

      <section className="skills-section">
        <div>
          <p className="overline">Skills used in projects</p>
          <h2>Technical &<br />research skills.</h2>
        </div>
        <ul className="skill-groups">
          {skillGroups.map((group, index) => (
            <li key={group.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div><strong>{group.title}</strong><p>{group.skills}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <footer id="contact">
        <p className="overline">Contact & project links</p>
        <h2>GitHub and<br />contact information.</h2>
        <a className="footer-link" href="https://github.com/Natchapoom2548" target="_blank" rel="noreferrer">
          Find me on GitHub <ArrowIcon />
        </a>
        <a className="footer-link footer-email" href="mailto:natchapom1331@gmail.com">
          natchapom1331@gmail.com <ArrowIcon />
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
