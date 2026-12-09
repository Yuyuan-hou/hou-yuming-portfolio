import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { experience, metrics, profile, strengths } from './portfolio'
import CardNav from './CardNav'
import Crosshair from './Crosshair'
import Magnet from './Magnet'
import { DeferredWorkGallery, PortfolioBackdrop } from './DeferredSections'
import BorderGlow from './BorderGlow'
import { usePortfolioMotion } from './motion'
import './styles.css'
import './motion.css'

const media = (file) => `${import.meta.env.BASE_URL}media/${file}`
const phoneLink = `tel:${profile.phone.replaceAll('-', '')}`
const emailLink = `mailto:${profile.email}`

const navigationCards = [
  {
    label: '关于我',
    description: '个人介绍、教育背景与实习经历',
    links: [{ label: '查看个人经历', href: '#about' }],
  },
  {
    label: '作品集',
    description: '视觉设计与创作实践',
    links: [{ label: '浏览作品', href: '#work' }],
  },
  {
    label: '个人优势',
    description: '品牌视觉、动态影像与摄影',
    links: [{ label: '查看设计能力', href: '#skills' }],
  },
]

const navigationColors = {
  '--cn-bar': 'var(--site-nav-height)',
  '--cn-panel': '#100d10d4',
  '--cn-tile': 'linear-gradient(155deg, #312523, #211b1e)',
  '--cn-text': 'var(--text)',
  '--cn-muted': 'var(--muted)',
  '--cn-ring': 'var(--accent)',
  '--cn-cta': 'var(--accent)',
  '--cn-cta-ink': 'var(--background)',
}

function WordmarkContents() {
  return <><span className="wordmark-symbol" aria-hidden="true" />{profile.name}</>
}

function Wordmark() {
  return <a className="wordmark" href="#top"><WordmarkContents /></a>
}

function SiteHeader({ heroRef }) {
  const [isFloating, setIsFloating] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsFloating(!entry.isIntersecting && entry.boundingClientRect.bottom <= 1)
    }, { rootMargin: '-1px 0px 0px' })

    observer.observe(heroRef.current)
    return () => observer.disconnect()
  }, [heroRef])

  return (
    <header className={isFloating ? 'site-header is-floating' : 'site-header'}>
      <div className="shell">
        <CardNav
          logo={<span className="wordmark"><WordmarkContents /></span>}
          logoAlt={profile.name + '，返回顶部'}
          logoHref="#top"
          items={navigationCards}
          cta={{ label: '联系我', href: '#contact' }}
          theme="dark"
          surface="glass"
          openOn="click"
          cardEffect="rise"
          cardHeight={148}
          maxWidth={960}
          intro={false}
          ariaLabel="主导航"
          style={navigationColors}
        />
      </div>
    </header>
  )
}

function Hero({ sectionRef }) {
  const videoRef = useRef(null)
  const playbackPreference = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    const hero = sectionRef.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false

    function syncPlayback() {
      const wantsPlayback = playbackPreference.current ?? !motion.matches
      const openingFinished = !hero.hasAttribute('data-opening')
      if (visible && !document.hidden && wantsPlayback && (openingFinished || playbackPreference.current === true)) {
        video.play().catch(() => {})
      } else {
        video.pause()
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.05
      syncPlayback()
    }, { threshold: 0.05 })

    observer.observe(hero)
    hero.addEventListener('heroopeningend', syncPlayback)
    motion.addEventListener('change', syncPlayback)
    document.addEventListener('visibilitychange', syncPlayback)
    return () => {
      observer.disconnect()
      hero.removeEventListener('heroopeningend', syncPlayback)
      motion.removeEventListener('change', syncPlayback)
      document.removeEventListener('visibilitychange', syncPlayback)
      video.pause()
    }
  }, [sectionRef])

  function toggleVideo() {
    const video = videoRef.current
    playbackPreference.current = video.paused
    if (video.paused) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }

  return (
    <section className="hero" id="top" aria-labelledby="hero-title" ref={sectionRef}>
      <video
        className="hero-video"
        ref={videoRef}
        poster={media('hero-portfolio.jpg')}
        src={media('hero-portfolio.mp4')}
        loop
        muted
        playsInline
        preload="none"
        aria-hidden="true"
        onPlaying={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      <div className="hero-opening" aria-hidden="true">
        <span className="hero-opening-left" />
        <span className="hero-opening-right" />
      </div>
      <div className="shell hero-inner">
        <div className="hero-content">
          <h1 className="hero-title" id="hero-title">
            <span lang="en">YUMING</span>
          </h1>
          <div className="hero-portrait">
            <img src={media('hero-portrait.jpg')} alt={`${profile.name}的肖像`} width={834} height={1114} fetchPriority="high" />
          </div>
          <div className="hero-details">
            <p className="hero-role"><span>视觉设计师</span><span>2027 届</span></p>
            <p className="hero-statement">
              <span className="hero-statement-line">让想象</span>
              <span className="hero-statement-line">有形</span>
            </p>
            <div className="hero-intro">
              <p>视觉传达设计</p>
              <p className="hero-description">品牌视觉、AI 创意与动态影像</p>
              <Magnet>
                <a className="button button-light" href="#about">了解我的经历</a>
              </Magnet>
            </div>
          </div>
        </div>
        <div className="hero-footer">
          <a className="scroll-link" href="#about"><i aria-hidden="true" />向下浏览</a>
          <Magnet>
            <button className="motion-button" type="button" onClick={toggleVideo} aria-label={isPlaying ? '暂停背景视频' : '播放背景视频'}>
              <i className={isPlaying ? 'pause-icon' : 'play-icon'} aria-hidden="true" />
            </button>
          </Magnet>
        </div>
      </div>
    </section>
  )
}

function SectionHeading({ id, english, children }) {
  return (
    <div className="section-heading">
      <span className="section-display" lang="en" aria-hidden="true" data-long-title={english.length > 9 || undefined}>
        <span className="section-display-title">{english}</span>
      </span>
      <h2 id={id}>{children}</h2>
    </div>
  )
}

const portfolioCardGlow = {
  glowColor: '12 100 74',
  colors: ['var(--accent)', '#ff965f', '#ffd2aa'],
  backgroundColor: 'var(--surface)',
  glowRadius: 24,
  fillOpacity: 0.35,
}

function About() {
  return (
    <section className="shell section" id="about" aria-labelledby="about-title">
      <SectionHeading id="about-title" english="Profile">关于我</SectionHeading>
      <BorderGlow className="profile-glow" {...portfolioCardGlow}>
        <div className="profile-grid">
          <img
            className="profile-portrait"
            src={media('profile-portrait.jpg')}
            alt={profile.name + '的正面照片'}
            width={843}
            height={881}
            loading="lazy"
            decoding="async"
          />
          <div className="profile-copy">
            <h3>{profile.name}</h3>
            <p>{profile.intro}</p>
            <p>{profile.focus}</p>
            <ul className="profile-links">
              <li>{profile.location}</li>
              <li><a href={emailLink}>{profile.email}</a></li>
              <li><a href={phoneLink}>{profile.phone}</a></li>
            </ul>
            <dl className="metrics">
              {metrics.map(({ value, label }) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </BorderGlow>
      <BorderGlow className="profile-glow" {...portfolioCardGlow}>
        <div className="experience">
          <h3>教育与实习</h3>
          <ul className="timeline">
            {experience.map(({ period, title, detail }) => (
              <li key={title}><span>{period}</span><strong>{title}</strong><span>{detail}</span></li>
            ))}
          </ul>
        </div>
      </BorderGlow>
    </section>
  )
}

function Work() {
  return (
    <section className="work-section" id="work" aria-labelledby="work-title">
      <div className="shell section">
        <SectionHeading id="work-title" english="Portfolio">作品集</SectionHeading>
        <DeferredWorkGallery />
      </div>
    </section>
  )
}

function Strengths() {
  return (
    <section className="shell section" id="skills" aria-labelledby="skills-title">
      <SectionHeading id="skills-title" english="Capabilities">个人优势</SectionHeading>
      <div className="strength-grid">
        {strengths.map(({ title, description, tools }) => (
          <BorderGlow key={title} {...portfolioCardGlow}>
            <article className="strength">
              <h3>{title}</h3>
              <p>{description}</p>
              <ul className="tools">{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
            </article>
          </BorderGlow>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const [copyStatus, setCopyStatus] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyStatus('邮箱已复制')
    } catch {
      setCopyStatus('复制失败，请手动选择上方邮箱地址')
    }
  }

  return (
    <footer className="contact" role="contentinfo" id="contact" aria-labelledby="contact-title">
      <div className="shell contact-inner">
        <div className="contact-content">
          <SectionHeading id="contact-title" english="Contact">聊聊设计。</SectionHeading>
          <p className="contact-description">期待 2027 届校招全职岗位和视觉设计合作。</p>
          <div className="contact-actions">
            <Magnet>
              <a className="button button-light" href={emailLink}>发送邮件</a>
            </Magnet>
            <Magnet>
              <button className="button button-outline" type="button" onClick={copyEmail}>复制邮箱</button>
            </Magnet>
          </div>
          <div className="contact-addresses">
            <a href={emailLink}>{profile.email}</a>
            <a href={phoneLink}>{profile.phone}</a>
          </div>
          <p className="copy-status" role="status">{copyStatus}</p>
        </div>
        <div className="contact-footer"><Wordmark /><a href="#top">返回顶部</a></div>
      </div>
    </footer>
  )
}

function App() {
  const heroRef = useRef(null)
  const contentRef = useRef(null)
  usePortfolioMotion(heroRef, contentRef)

  return (
    <>
      <a className="skip-link" href="#about">跳转到个人经历</a>
      <SiteHeader heroRef={heroRef} />
      <Crosshair className="crosshair-viewport" hideCursor />
      <main>
        <Hero sectionRef={heroRef} />
        <div className="page-surface">
          <PortfolioBackdrop />
          <div className="page-content" ref={contentRef}>
            <About />
            <Work />
            <Strengths />
            <Contact />
          </div>
        </div>
      </main>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
