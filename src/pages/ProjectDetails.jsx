import { ArrowLeft, CircleDot } from 'lucide-react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import ProjectLinks from '../components/ProjectLinks'
import { projects } from '../data/projects'

function ProjectDetails() {
  const { projectId } = useParams()
  const project = projects.find((item) => item.id === projectId)
  const [previewState, setPreviewState] = useState('loading')

  if (!project) {
    return (
      <>
        <Navbar />
        <main className="foundation-section" id="main-content" tabIndex="-1">
          <p className="eyebrow"><span className="eyebrow-line" /> Project details</p>
          <h1>Project not found</h1>
          <p>This project may have moved or the link may be incorrect.</p>
          <a className="button" href="/#projects"><ArrowLeft size={17} /> Back to projects</a>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="project-detail-page" id="main-content" tabIndex="-1">
        <div className="container">
          <nav className="project-breadcrumbs" aria-label="Breadcrumb">
            <a href="/#projects">Projects</a>
            <span aria-hidden="true">/</span>
            <span>{project.title}</span>
          </nav>
          <header className="project-detail-heading">
            <span className="project-category">{project.category}</span>
            <h1>{project.title}</h1>
            <p>{project.description}</p>
            <ProjectLinks project={project} />
          </header>
          <figure className="project-detail-visual" aria-busy={previewState === 'loading'}>
            <img
              className={previewState === 'loaded' ? 'project-detail-image-loaded' : 'project-detail-image-hidden'}
              src={project.image}
              alt={`${project.title} project preview`}
              fetchPriority="high"
              decoding="async"
              onLoad={() => setPreviewState('loaded')}
              onError={() => setPreviewState('error')}
            />
            {previewState !== 'loaded' && (
              <span className="project-detail-image-loading" aria-hidden="true">
                {previewState === 'error' ? 'Preview unavailable' : 'Loading preview…'}
              </span>
            )}
          </figure>
          <div className="project-detail-grid">
            <div className="project-detail-content">
              <section className="project-detail-block">
                <p className="eyebrow"><span className="eyebrow-line" /> Project overview</p>
                <p>{project.overview}</p>
              </section>
              <section className="project-detail-block">
                <p className="eyebrow"><span className="eyebrow-line" /> Problem statement</p>
                <p>{project.problem}</p>
              </section>
              <section className="project-detail-block">
                <p className="eyebrow"><span className="eyebrow-line" /> Solution</p>
                <p>{project.solution}</p>
              </section>
              <section className="project-detail-block">
                <p className="eyebrow"><span className="eyebrow-line" /> Key features</p>
                <ul className="project-feature-list">
                  {project.features.map((feature) => (
                    <li key={feature}><CircleDot size={15} /> {feature}</li>
                  ))}
                </ul>
              </section>
            </div>
            <aside className="project-detail-aside">
              <p className="eyebrow"><span className="eyebrow-line" /> Technologies</p>
              <div className="project-detail-tech">
                {project.technologies.map((technology) => (
                  <span className="project-tech-badge" key={technology}>{technology}</span>
                ))}
              </div>
              <a className="project-back-link" href="/#projects">
                <ArrowLeft size={15} /> Back to all projects
              </a>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default ProjectDetails
