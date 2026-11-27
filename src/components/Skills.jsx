import { motion, useReducedMotion } from 'framer-motion'
import {
  Atom,
  Braces,
  Code2,
  CodeXml,
  Database,
  FileCode2,
  GitBranch,
  GitFork,
  Monitor,
  Network,
  Palette,
  PanelsTopLeft,
  Send,
  Server,
  Terminal,
  Workflow,
} from 'lucide-react'
import { skills } from '../data/skills'

const skillIcons = {
  Atom,
  Braces,
  Code2,
  CodeXml,
  Database,
  FileCode2,
  GitBranch,
  GitFork,
  Monitor,
  Network,
  Palette,
  PanelsTopLeft,
  Send,
  Server,
  Terminal,
  Workflow,
}

function Skills() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="skills-section" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <div className="skills-section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> A growing toolkit</p>
            <h2 id="skills-heading">Learning by <span>building.</span></h2>
          </div>
          <p className="skills-intro">
            Technologies I&apos;m exploring and using to create practical digital experiences. No ratings—just a clear view of my current toolkit.
          </p>
        </div>
        <div className="skills-grid">
          {skills.map((category, index) => {
            const CategoryIcon = skillIcons[category.icon]

            return (
              <motion.article
                className={`skills-card skills-card-span-${category.span}`}
                key={category.category}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: reduceMotion ? 0 : 0.42, delay: reduceMotion ? 0 : index * 0.06 }}
              >
                <div className="skills-card-heading">
                  <span className="skills-category-icon"><CategoryIcon size={20} strokeWidth={1.8} /></span>
                  <div className="skills-category-copy">
                    <h3>{category.category}</h3>
                    <p>{category.description}</p>
                  </div>
                  <span className="skills-category-index">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="skill-chip-grid">
                  {category.items.map((skill) => {
                    const SkillIcon = skillIcons[skill.icon]

                    return (
                      <div className="skill-chip" key={skill.name}>
                        <span className="skill-chip-icon"><SkillIcon size={16} strokeWidth={1.8} /></span>
                        <span>{skill.name}</span>
                      </div>
                    )
                  })}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills
