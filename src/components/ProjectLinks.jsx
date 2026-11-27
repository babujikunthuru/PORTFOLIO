import { CodeXml, ExternalLink } from 'lucide-react'
import { getSafeExternalUrl } from '../utils/projectLinks'

function ProjectLinks({ project, compact = false }) {
  const sourceUrl = getSafeExternalUrl(project.githubUrl)
  const demoUrl = getSafeExternalUrl(project.liveUrl)

  return (
    <div className={`project-links${compact ? ' project-links-compact' : ''}`}>
      {sourceUrl ? (
        <a
          className="project-external-link"
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <CodeXml size={15} />
          <span>GitHub</span>
          <ExternalLink size={13} />
        </a>
      ) : (
        <span className="project-external-link project-link-unavailable" aria-label="Source code coming soon">
          <CodeXml size={15} />
          <span>Source coming soon</span>
        </span>
      )}
      {demoUrl ? (
        <a
          className="project-external-link"
          href={demoUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <ExternalLink size={15} />
          <span>Live demo</span>
          <ExternalLink size={13} />
        </a>
      ) : (
        <span className="project-external-link project-link-unavailable" aria-label="Live demo coming soon">
          <ExternalLink size={15} />
          <span>Demo coming soon</span>
        </span>
      )}
    </div>
  )
}

export default ProjectLinks
