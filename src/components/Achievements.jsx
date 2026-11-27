import { motion, useReducedMotion } from 'framer-motion'
import { CircleDot, Code2, Flame } from 'lucide-react'
import { achievements } from '../data/achievements'

const achievementIcons = { Code2, CircleDot, Flame }

function Achievements() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="achievements-section" id="achievements" aria-labelledby="achievements-heading">
      <div className="container">
        <div className="achievements-heading">
          <div className="section-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> CareerEzi progress</p>
            <h2 id="achievements-heading">Small steps. <span>Real progress.</span></h2>
          </div>
          <p className="achievements-intro">
            Coding activity and points recorded on CareerEzi.
          </p>
        </div>

        <div className="achievement-grid">
          {achievements.map((achievement, index) => {
            const Icon = achievementIcons[achievement.icon]

            return (
              <motion.article
                className="achievement-card"
                key={achievement.id}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: reduceMotion ? 0 : 0.38, delay: reduceMotion ? 0 : index * 0.07 }}
              >
                <span className="achievement-icon"><Icon size={20} strokeWidth={1.8} /></span>
                <strong className="achievement-value">{achievement.value}</strong>
                <span className="achievement-label">{achievement.label}</span>
                <span className="achievement-accent" aria-hidden="true" />
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Achievements
