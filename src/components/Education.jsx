import { motion, useReducedMotion } from 'framer-motion'
import { Building2, BrainCircuit, CalendarDays, GraduationCap, MapPin } from 'lucide-react'
import { personalInfo } from '../data/personalInfo'

function Education() {
  const reduceMotion = useReducedMotion()
  const { education, fellowship } = personalInfo

  return (
    <section className="journey-section" id="education" aria-labelledby="journey-heading">
      <div className="container">
        <div className="journey-heading">
          <div className="section-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> Education & experience</p>
            <h2 id="journey-heading">An evolving <span>journey.</span></h2>
          </div>
          <p className="journey-intro">
            A scientific education alongside focused, ongoing technical learning.
          </p>
        </div>

        <div className="journey-timeline">
          <div className="journey-timeline-item">
            <span className="journey-marker" aria-hidden="true">
              <GraduationCap size={21} strokeWidth={1.8} />
            </span>
            <motion.article
              className="journey-card"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: reduceMotion ? 0 : 0.45 }}
            >
              <div className="journey-card-top">
                <span className="journey-type">Education</span>
                <span className="journey-period"><CalendarDays size={14} /> {education.period}</span>
              </div>
              <h3>{education.degree}</h3>
              <p className="journey-institution">{education.college}</p>
              <div className="journey-meta">
                <span><Building2 size={15} /> {education.university}</span>
                <span><MapPin size={15} /> {education.city}</span>
              </div>
              <div className="journey-result">
                <span>CGPA</span>
                <strong>{education.cgpa}</strong>
              </div>
            </motion.article>
          </div>

          <div className="journey-timeline-item" id="experience">
            <span className="journey-marker journey-marker-current" aria-hidden="true">
              <BrainCircuit size={20} strokeWidth={1.8} />
            </span>
            <motion.article
              className="journey-card journey-card-current"
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : 0.08 }}
            >
              <div className="journey-card-top">
                <span className="journey-type">Fellowship · Current learning experience</span>
                <span className="journey-period"><CalendarDays size={14} /> {fellowship.year}</span>
              </div>
              <h3>{fellowship.name}</h3>
              <p className="journey-description">{fellowship.description}</p>
              <div className="journey-meta">
                <span><MapPin size={15} /> {fellowship.location}</span>
              </div>
            </motion.article>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
