import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProjectLinks from './ProjectLinks'
import { getSafeExternalUrl } from '../utils/projectLinks'

function ProjectCard({ project, index }) {
  const reduceMotion = useReducedMotion()
  const [imageState, setImageState] = useState('loading')
  const detailsPath = `/projects/${project.id}`
  const liveUrl = getSafeExternalUrl(project.liveUrl)
  const thumbnail = (
    <>
      <img
        className={`project-thumbnail${imageState === 'loaded' ? ' project-thumbnail-loaded' : ''}${imageState === 'error' ? ' project-thumbnail-error' : ''}`}
        src={project.image}
        alt={`${project.title} project thumbnail`}
        loading="lazy"
        decoding="async"
        width="640"
        height="372"
        onLoad={() => setImageState('loaded')}
        onError={() => setImageState('error')}
      />
      {imageState !== 'loaded' && (
        <span className="project-image-status" aria-hidden="true">
          {imageState === 'error' ? 'Preview unavailable' : 'Loading preview…'}
        </span>
      )}
      <span className="project-image-index">{String(index + 1).padStart(2, '0')}</span>
      <span className="project-image-arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>
    </>
  )

  return (
    <motion.article
      className="project-card"
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.42, delay: reduceMotion ? 0 : index * 0.05 }}
    >
      {liveUrl ? (
        <a
          className="project-image-link"
          aria-busy={imageState === 'loading'}
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} live project in a new tab`}
        >
          {thumbnail}
        </a>
      ) : (
        <Link
          className="project-image-link"
          to={detailsPath}
          aria-label={`View ${project.title} project details`}
          aria-busy={imageState === 'loading'}
        >
          {thumbnail}
        </Link>
      )}
      <div className="project-card-content">
        <div className="project-card-heading">
          <span className="project-category">{project.category}</span>
          <h3><Link to={detailsPath}>{project.title}</Link></h3>
        </div>
        <p className="project-description">{project.description}</p>
        <div className="project-technologies" aria-label={`${project.title} technologies`}>
          {project.technologies.map((technology) => (
            <span className="project-tech-badge" key={technology}>{technology}</span>
          ))}
        </div>
        <ProjectLinks project={project} compact />
        <Link className="project-details-link" to={detailsPath}>
          View details <ArrowUpRight size={15} />
        </Link>
      </div>
    </motion.article>
  )
}

export default ProjectCard
