import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Mail,
  Sparkles,
} from 'lucide-react'
import { personalInfo } from '../data/personalInfo'
import ResumeDownload from './ResumeDownload'

const roles = [
  'Full-Stack Developer',
  'React.js Developer',
  'JavaScript Programmer',
  'Python Programmer',
  'AI Enthusiast',
]

function GitHubMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-1.9c-3.14.68-3.8-1.34-3.8-1.34-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.68.08-.68 1.13.08 1.73 1.16 1.73 1.16 1 .1.53 2.55 3.75 1.79.1-.72.4-1.2.72-1.48-2.5-.29-5.14-1.25-5.14-5.56 0-1.23.44-2.24 1.16-3.03-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.16a10.7 10.7 0 0 1 5.64 0c2.15-1.46 3.1-1.16 3.1-1.16.61 1.55.23 2.69.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.32-2.64 5.27-5.16 5.55.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
    </svg>
  )
}

function LinkedInMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M20.45 20.45h-3.55v-5.56c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.44c.98 0 1.79-.77 1.79-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

const socialLinks = [
  { label: 'GitHub', href: personalInfo.profiles.github, Icon: GitHubMark },
  { label: 'LinkedIn', href: personalInfo.profiles.linkedin, Icon: LinkedInMark },
  { label: 'Email', href: `mailto:${personalInfo.email}`, Icon: Mail },
]

function Hero() {
  const reduceMotion = useReducedMotion()
  const [roleIndex, setRoleIndex] = useState(0)
  const [typedRole, setTypedRole] = useState('')
  const [typingState, setTypingState] = useState('typing')
  const fullRole = roles[roleIndex]

  useEffect(() => {
    if (reduceMotion) {
      return undefined
    }

    const delay = typingState === 'holding' ? 1100 : typingState === 'typing' ? 72 : 38
    const timer = window.setTimeout(() => {
      if (typingState === 'typing') {
        if (typedRole.length < fullRole.length) {
          setTypedRole(fullRole.slice(0, typedRole.length + 1))
        } else {
          setTypingState('holding')
        }
      } else if (typingState === 'holding') {
        setTypingState('deleting')
      } else if (typedRole.length > 0) {
        setTypedRole(typedRole.slice(0, -1))
      } else {
        setRoleIndex((currentIndex) => (currentIndex + 1) % roles.length)
        setTypingState('typing')
      }
    }, delay)

    return () => window.clearTimeout(timer)
  }, [fullRole, reduceMotion, typedRole, typingState])

  return (
    <section className="hero-section" id="home">
      <motion.div
        className="container hero-content"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.7 }}
      >
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            {personalInfo.username}
            <span className="eyebrow-year">Developer portfolio</span>
          </p>
          <h1>Hello, I&apos;m <span>Kunthuru<br className="desktop-break" /> Babuji.</span></h1>
          <p className="hero-role">{personalInfo.title}</p>
          <p className="typed-role" aria-label={fullRole}>
            <span className="typed-role-prefix">Currently exploring</span>
            <span className="typed-role-value" aria-hidden="true">{reduceMotion ? roles[0] : typedRole}</span>
            <span className="typing-caret" aria-hidden="true" />
          </p>
          <p className="hero-description">
            Building Digital Experiences Through Code and Innovation.
          </p>
          <div className="hero-actions">
            <a className="button" href="/#projects">
              Explore My Projects <ArrowDownRight size={18} />
            </a>
            <ResumeDownload compact />
            <a className="text-link" href={`mailto:${personalInfo.email}`}>
              Contact Me <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="hero-bottom">
            <div className="hero-meta">
              <span className="availability"><Sparkles size={15} /> {personalInfo.fellowship.name}</span>
              <span className="meta-divider" />
              <span>{personalInfo.location}</span>
            </div>
            <div className="social-links" aria-label="Social profiles">
              {socialLinks.map(({ label, href, Icon }) => (
                href ? (
                  <a
                    className="social-icon"
                    href={href}
                    key={label}
                    aria-label={label}
                    title={label}
                    target={href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
                  >
                    <Icon size={17} />
                  </a>
                ) : (
                  <button
                    className="social-icon social-icon-disabled"
                    type="button"
                    key={label}
                    aria-label={`${label} profile URL not configured`}
                    title={`Add your ${label} profile URL in src/data/personalInfo.js`}
                    disabled
                  >
                    <Icon size={17} />
                  </button>
                )
              ))}
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-sun" />
          <div className="visual-card">
            <div className="visual-card-top">
              <span className="visual-card-label"><Sparkles size={14} /> A curious mind</span>
              <span className="visual-card-index">01 / 03</span>
            </div>
            <div className="portrait-placeholder">
              {personalInfo.profileImage ? (
                <img
                  className="profile-photo"
                  src={personalInfo.profileImage}
                  alt="Kunthuru Babuji"
                  decoding="async"
                />
              ) : (
                <div className="profile-photo-empty">
                  <span className="portrait-initials">KB</span>
                  <span className="photo-edit-note">Add public/images/kunthuru-babuji-profile.png<br />and set profileImage in personalInfo.js</span>
                </div>
              )}
              <div className="portrait-caption">
                <Code2 size={16} />
                <span>Building what&apos;s next</span>
              </div>
            </div>
            <div className="visual-card-bottom">
              <span>Biotechnology <i>×</i> Technology</span>
              <span className="card-spark">✳</span>
            </div>
          </div>
          <div className="visual-stamp" aria-hidden="true">LEARN<br />BUILD<br />GROW</div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
