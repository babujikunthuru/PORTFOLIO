import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, BrainCircuit, MapPin } from 'lucide-react'
import { personalInfo } from '../data/personalInfo'

function About() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="intro-section" id="about">
      <div className="container">
        <motion.div
          className="intro-layout"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduceMotion ? 0 : 0.42 }}
        >
          <div className="intro-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> A little about me</p>
            <h2>Science mindset.<br /><span>Technology in motion.</span></h2>
          </div>
          <div className="intro-copy">
            <p>{personalInfo.about}</p>
            <p className="about-username">{personalInfo.username}</p>
          </div>
        </motion.div>
        <motion.article
          className="fellowship-card"
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : 0.08 }}
        >
          <span className="fellowship-icon"><BrainCircuit size={22} /></span>
          <div className="fellowship-copy">
            <span className="fellowship-kicker">Currently learning through</span>
            <h3>{personalInfo.fellowship.name}</h3>
          </div>
          <span className="fellowship-location"><MapPin size={15} /> {personalInfo.fellowship.location}</span>
          <a
            className="fellowship-link"
            href={`mailto:${personalInfo.email}`}
            aria-label="Contact Babuji"
            title="Contact Babuji"
          >
            <ArrowUpRight size={18} />
          </a>
        </motion.article>
      </div>
    </section>
  )
}

export default About
