import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Download,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import {
  campus,
  contactChannels,
  education,
  experience,
  honor,
  metrics,
  navItems,
  portfolioCategories,
  portfolioItems,
  profile,
  skills,
  tools,
} from "./data";

const HeroVideoUrl =
  "https://assets.mixkit.co/videos/31497/31497-720.mp4";
const HeroPosterUrl =
  "https://assets.mixkit.co/videos/31497/31497-thumb-720-0.jpg";

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [ids]);

  return active;
}

function Header({ active }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="header-inner">
        <a className="brand" href="#home" aria-label="回到首页">
          <span className="brand-mark">侯</span>
          <span className="brand-copy">
            <strong>HOU YUMING</strong>
            <small>VISUAL DESIGNER</small>
          </span>
        </a>

        <nav className={`nav ${open ? "is-open" : ""}`} aria-label="主导航">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={active === item.href ? "is-active" : ""}
              onClick={() => setOpen(false)}
            >
              <span>{item.number}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="text-link" href={`mailto:${profile.email}`}>
            {profile.email}
            <ArrowUpRight size={15} strokeWidth={1.8} />
          </a>
          <a className="button button-primary header-contact" href="#contact">
            联系我
          </a>
          <button
            className="menu-button"
            type="button"
            aria-label={open ? "关闭菜单" : "打开菜单"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const [videoOk, setVideoOk] = useState(true);

  return (
    <section className="hero" id="home">
      <div className="hero-media" aria-hidden="true">
        <div className="hero-noise" />
        <div className="hero-grid" />
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        {videoOk && (
          <video
            className="hero-video"
            src={HeroVideoUrl}
            poster={HeroPosterUrl}
            autoPlay
            muted
            loop
            playsInline
            onError={() => setVideoOk(false)}
          />
        )}
      </div>
      <div className="hero-shade" aria-hidden="true" />

      <div className="hero-content">
        <div className="hero-meta">
          <span className="status-dot" />
          2027 届校招 · 可接受实习
        </div>
        <h1>
          <span className="hero-title-main">侯堉铭</span>
          <span className="hero-title-sub">
            视觉传达设计
            <span className="title-slash">/</span>
            <span className="title-en">VISUAL DESIGN</span>
          </span>
        </h1>
        <p className="hero-lede">
          平面设计 / 品牌视觉设计师。用克制的视觉语言，把品牌意图做成能被理解、被记住、被执行的画面。
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">
            查看作品集
            <ArrowUpRight size={17} strokeWidth={1.8} />
          </a>
          <a className="button button-ghost" href="#contact">
            联系我
          </a>
        </div>
      </div>

      <div className="hero-footer">
        <span>PORTFOLIO / 2027</span>
        <a href="#about" aria-label="向下浏览">
          <ArrowDown size={20} strokeWidth={1.5} />
        </a>
        <span>SHIJIAZHUANG · TIANJIN · HANGZHOU</span>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about">
      <div className="section-shell">
        <SectionHeading index="01" eyebrow="PROFILE" title="关于我" />

        <div className="about-layout">
          <div className="portrait-wrap">
            <div className="portrait">
              <img
                className="portrait-photo"
                src="./images/portrait-main.jpg"
                alt="侯堉铭个人照片"
              />
              <div className="portrait-grid" />
              <img
                className="portrait-secondary"
                src="./images/portrait-secondary.jpg"
                alt="侯堉铭生活照"
              />
              <span className="portrait-caption">PORTRAIT / 2027</span>
              <span className="portrait-code">26.09°N · 114.50°E</span>
            </div>
          </div>

          <div className="about-copy">
            <p className="about-intro">
              我是侯堉铭，视觉传达设计专业 2027 届本科毕业生。专科阶段主攻平面设计方向，
              这段从动漫制作技术到品牌视觉的学习路径，让我更习惯同时用
              <strong>叙事逻辑</strong>与<strong>执行标准</strong>来思考设计。
            </p>
            <p className="about-summary">{profile.summary}</p>

            <div className="metric-grid">
              {metrics.map((metric) => (
                <div className="metric" key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>

            <div className="quick-contacts">
              <a href={`tel:${profile.phone}`}>
                <Phone size={16} strokeWidth={1.7} />
                {profile.phone}
              </a>
              <a href={`mailto:${profile.email}`}>
                <Mail size={16} strokeWidth={1.7} />
                {profile.email}
              </a>
              <span>
                <MapPin size={16} strokeWidth={1.7} />
                {profile.location} · {profile.cities}
              </span>
            </div>
          </div>
        </div>

        <div className="resume-grid">
          <article className="resume-card">
            <div className="resume-card-head">
              <span>EDUCATION</span>
              <strong>教育背景</strong>
            </div>
            <div className="timeline">
              {education.map((item) => (
                <div className="timeline-item" key={item.school}>
                  <div className="timeline-marker" />
                  <div>
                    <h3>{item.school}</h3>
                    <p>{item.major}</p>
                    <span>{item.period}</span>
                    <small>{item.note}</small>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="resume-card">
            <div className="resume-card-head">
              <span>EXPERIENCE</span>
              <strong>实习与校园</strong>
            </div>
            <div className="timeline">
              {experience.map((item) => (
                <div className="timeline-item" key={item.company}>
                  <div className="timeline-marker" />
                  <div>
                    <h3>{item.company}</h3>
                    <p>{item.role}</p>
                    <span>
                      {item.period} · {item.location}
                    </span>
                    <ul>
                      {item.points.slice(0, 2).map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
              {campus.map((item) => (
                <div className="timeline-item" key={item.org}>
                  <div className="timeline-marker" />
                  <div>
                    <h3>{item.org}</h3>
                    <p>{item.role}</p>
                    <span>{item.period}</span>
                    <ul>
                      {item.points.slice(0, 1).map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ index, eyebrow, title }) {
  return (
    <div className="section-heading">
      <div className="section-index">{index}</div>
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      <div className="section-rule" />
    </div>
  );
}

function getPortfolioCategory(categoryId) {
  return portfolioCategories.find((category) => category.id === categoryId);
}

function Projects() {
  const [view, setView] = useState({ type: "overview" });

  const currentItem =
    view.type === "item"
      ? portfolioItems.find((item) => item.id === view.id)
      : null;
  const currentCategory =
    view.type === "category" || view.type === "item"
      ? getPortfolioCategory(view.type === "category" ? view.id : currentItem?.category)
      : null;

  const scrollToWork = () => {
    document.getElementById("work")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const openCategory = (categoryId) => {
    setView({ type: "category", id: categoryId });
    window.setTimeout(scrollToWork, 0);
  };

  const openItem = (itemId) => {
    setView({ type: "item", id: itemId });
    window.setTimeout(scrollToWork, 0);
  };

  const showOverview = () => {
    setView({ type: "overview" });
    window.setTimeout(scrollToWork, 0);
  };

  const heading =
    view.type === "overview"
      ? { eyebrow: "PORTFOLIO", title: "作品集" }
      : view.type === "category"
        ? {
            eyebrow: "PORTFOLIO / COLLECTION",
            title: currentCategory?.label ?? "作品分类",
          }
        : {
            eyebrow: "PORTFOLIO / PROJECT",
            title: "作品详情",
          };

  return (
    <section className="section work" id="work">
      <div className="section-shell">
        <SectionHeading index="02" eyebrow={heading.eyebrow} title={heading.title} />

        {view.type === "overview" && (
          <PortfolioOverview onOpenCategory={openCategory} />
        )}

        {view.type === "category" && currentCategory && (
          <CategoryDetail
            category={currentCategory}
            onBack={showOverview}
            onOpenItem={openItem}
          />
        )}

        {view.type === "item" && currentItem && currentCategory && (
          <ProjectDetail
            item={currentItem}
            category={currentCategory}
            onBack={() => openCategory(currentCategory.id)}
            onOpenItem={openItem}
          />
        )}
      </div>
    </section>
  );
}

function PortfolioOverview({ onOpenCategory }) {
  const collections = portfolioCategories.filter((category) => category.id !== "all");

  return (
    <>
      <div className="work-heading-row">
        <p>从品牌包装到动态视觉，作品按类别整理为 5 个合集。</p>
        <span className="work-count">
          {portfolioItems.length} WORKS / {collections.length} COLLECTIONS
        </span>
      </div>

      <div className="collection-grid">
        {collections.map((category, index) => {
          const items = portfolioItems.filter(
            (item) => item.category === category.id,
          );
          return (
            <CollectionCard
              key={category.id}
              category={category}
              coverItem={items[0]}
              count={items.length}
              index={index}
              onClick={() => onOpenCategory(category.id)}
            />
          );
        })}
      </div>
    </>
  );
}

function CollectionCard({ category, coverItem, count, index, onClick }) {
  return (
    <article
      className="collection-card"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          onClick();
        }
      }}
    >
      <div className="collection-media">
        {coverItem?.type === "video" ? (
          <video
            src={coverItem.src}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        ) : (
          <img src={coverItem?.src} alt={category.label} loading="lazy" />
        )}
        <div className="collection-shade" />
        <span className="collection-count">{String(count).padStart(2, "0")} WORKS</span>
      </div>
      <div className="collection-info">
        <span className="collection-index">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3>{category.label}</h3>
        <p>{category.description}</p>
        <span className="collection-more">
          查看详情
          <ArrowUpRight size={17} strokeWidth={1.7} />
        </span>
      </div>
    </article>
  );
}

function CategoryDetail({ category, onBack, onOpenItem }) {
  const items = portfolioItems.filter((item) => item.category === category.id);

  return (
    <div className="category-detail">
      <DetailBackButton onClick={onBack}>返回作品集</DetailBackButton>
      <div className="category-detail-head">
        <div>
          <span className="eyebrow">COLLECTION</span>
          <h2>{category.label}</h2>
        </div>
        <p>{category.description}</p>
      </div>

      <div className="portfolio-grid">
        {items.map((item, index) => (
          <WorkCard
            key={item.id}
            item={item}
            index={index}
            onClick={() => onOpenItem(item.id)}
          />
        ))}
      </div>
    </div>
  );
}

function ProjectDetail({ item, category, onBack, onOpenItem }) {
  const categoryItems = portfolioItems.filter(
    (portfolioItem) => portfolioItem.category === category.id,
  );
  const currentIndex = categoryItems.findIndex(
    (portfolioItem) => portfolioItem.id === item.id,
  );
  const previousItem = categoryItems[currentIndex - 1];
  const nextItem = categoryItems[currentIndex + 1];

  return (
    <div className="project-detail">
      <DetailBackButton onClick={onBack}>返回{category.label}</DetailBackButton>

      <div className="project-detail-layout">
        <div className="project-detail-media">
          {item.type === "video" ? (
            <video src={item.src} autoPlay muted loop playsInline controls />
          ) : (
            <img src={item.src} alt={item.title} />
          )}
        </div>

        <aside className="project-detail-panel">
          <span className="project-detail-category">{category.label}</span>
          <h2>{item.title}</h2>
          <p className="project-detail-subtitle">{item.subtitle}</p>
          <p className="project-detail-description">{category.description}</p>

          <div className="project-detail-meta">
            <div>
              <span>PROJECT NO.</span>
              <strong>{String(currentIndex + 1).padStart(2, "0")}</strong>
            </div>
            <div>
              <span>MEDIUM</span>
              <strong>{item.type === "video" ? "动态视频" : "视觉图像"}</strong>
            </div>
            <div>
              <span>CATEGORY</span>
              <strong>{category.label}</strong>
            </div>
          </div>

          <div className="project-detail-nav">
            <button
              type="button"
              disabled={!previousItem}
              onClick={() => previousItem && onOpenItem(previousItem.id)}
            >
              <ArrowLeft size={17} strokeWidth={1.7} />
              上一件
            </button>
            <button
              type="button"
              disabled={!nextItem}
              onClick={() => nextItem && onOpenItem(nextItem.id)}
            >
              下一件
              <ArrowRight size={17} strokeWidth={1.7} />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}

function DetailBackButton({ children, onClick }) {
  return (
    <button className="detail-back-button" type="button" onClick={onClick}>
      <ArrowLeft size={16} strokeWidth={1.7} />
      {children}
    </button>
  );
}

function WorkCard({ item, index, onClick }) {
  const categoryLabel =
    getPortfolioCategory(item.category)?.label ?? item.category;

  return (
    <article
      className="work-card is-clickable"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          onClick();
        }
      }}
    >
      <div className="work-card-media">
        {item.type === "video" ? (
          <video
            src={item.src}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        ) : (
          <img src={item.src} alt={item.title} loading="lazy" />
        )}
        <div className="work-card-shade" />
        <span className="work-card-index">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="work-card-info">
        <span>{categoryLabel}</span>
        <h3>{item.title}</h3>
        <p>{item.subtitle}</p>
      </div>
    </article>
  );
}

function Strengths() {
  return (
    <section className="section strengths" id="strengths">
      <div className="section-shell">
        <SectionHeading index="03" eyebrow="CAPABILITIES" title="个人优势" />
        <div className="strengths-layout">
          <div className="strength-grid">
            {skills.map((skill) => {
              const Icon = skill.icon;
              return (
                <article className="strength-card" key={skill.title}>
                  <div className="strength-icon">
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                  <span className="strength-level">{skill.level}</span>
                  <h3>{skill.title}</h3>
                  <p>{skill.detail}</p>
                </article>
              );
            })}
          </div>

          <aside className="tool-panel">
            <div className="tool-panel-head">
              <span>TOOLKIT</span>
              <strong>工具熟练度</strong>
            </div>
            <div className="tool-list">
              {tools.map((tool) => (
                <div className="tool-row" key={tool.name}>
                  <div className="tool-name">
                    <span>{tool.name}</span>
                    <em>{tool.tag}</em>
                  </div>
                  <div className="tool-track">
                    <span style={{ width: `${tool.level}%` }} />
                  </div>
                  <b>{tool.level}%</b>
                </div>
              ))}
            </div>
            <div className="honor-row">
              <span>HONORS</span>
              {honor.map((item) => (
                <em key={item}>{item}</em>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-media" aria-hidden="true">
        <div className="contact-grid" />
        <div className="contact-beam" />
      </div>
      <div className="section-shell contact-shell">
        <div className="contact-kicker">LET'S WORK TOGETHER</div>
        <h2>
          期待与你的项目
          <br />
          建立<span>连接</span>
        </h2>
        <p className="contact-lede">
          如果你正在寻找一名可靠、审美在线、且能把设计推进到落地的品牌视觉设计师，
          欢迎通过以下方式联系我。
        </p>

        <div className="contact-actions">
          <a className="button button-primary" href={`mailto:${profile.email}`}>
            <Mail size={17} strokeWidth={1.7} />
            发送邮件
          </a>
          <a
            className="button button-ghost"
            href="./侯堉铭-2027届校招简历-平面品牌版.docx"
            download
          >
            <Download size={17} strokeWidth={1.7} />
            下载简历
          </a>
        </div>

        <div className="contact-grid-list">
          {contactChannels.map((channel) => {
            const Icon = channel.icon;
            return (
              <div className="contact-channel" key={channel.label}>
                <Icon size={18} strokeWidth={1.5} />
                <span>{channel.label}</span>
                <strong>{channel.value}</strong>
              </div>
            );
          })}
        </div>

        <div className="contact-footer">
          <span>© 2026 侯堉铭</span>
          <a href="#home">
            返回顶部
            <ChevronRight size={15} />
          </a>
          <span>PORTFOLIO / VISUAL DESIGN</span>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const sectionIds = useMemo(
    () => ["home", "about", "work", "strengths", "contact"],
    [],
  );
  const active = useScrollSpy(sectionIds);

  return (
    <>
      <Header active={active} />
      <main>
        <Hero />
        <About />
        <Projects />
        <Strengths />
        <Contact />
      </main>
    </>
  );
}
