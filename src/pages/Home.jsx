import { motion, useReducedMotion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Education from '../components/Education'
import Certifications from '../components/Certifications'
import Achievements from '../components/Achievements'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import { BrainCircuit, Leaf, Lightbulb } from 'lucide-react'

function Home() {
  const reduceMotion = useReducedMotion()

  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex="-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <section className="approach-section" id="approach">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow"><span className="eyebrow-line" /> What drives me</p>
              <h2>Curiosity, with <span>purpose.</span></h2>
            </div>
            <div className="principle-grid">
              <motion.article
                className="principle-card"
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: reduceMotion ? 0 : 0.38 }}
              >
                <span className="principle-icon"><Lightbulb size={21} /></span>
                <span className="principle-number">01</span>
                <h3>Keep learning</h3>
                <p>Stay open, build new skills, and keep moving forward one thoughtful step at a time.</p>
              </motion.article>
              <motion.article
                className="principle-card principle-card-featured"
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: reduceMotion ? 0 : 0.38, delay: reduceMotion ? 0 : 0.06 }}
              >
                <span className="principle-icon"><BrainCircuit size={21} /></span>
                <span className="principle-number">02</span>
                <h3>Build with intent</h3>
                <p>Explore full-stack development and AI to turn real-world challenges into useful experiences.</p>
              </motion.article>
              <motion.article
                className="principle-card"
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: reduceMotion ? 0 : 0.38, delay: reduceMotion ? 0 : 0.12 }}
              >
                <span className="principle-icon"><Leaf size={21} /></span>
                <span className="principle-number">03</span>
                <h3>Think in systems</h3>
                <p>Bring a science-minded perspective to collaboration, problem solving and practical technology.</p>
              </motion.article>
            </div>
          </div>
        </section>
        <Certifications />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default Home
