import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [query, setQuery] = useState('')
  const categories = ['All', ...new Set(projects.map((project) => project.category))]

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return projects.filter((project) => {
      const matchesCategory = activeCategory === 'All' || project.category === activeCategory
      const searchableText = [
        project.title,
        project.category,
        project.description,
        ...project.technologies,
      ].join(' ').toLowerCase()

      return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery))
    })
  }, [activeCategory, query])

  return (
    <section className="projects-section" id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <div className="projects-heading">
          <div className="section-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> Selected work</p>
            <h2 id="projects-heading">Ideas made <span>tangible.</span></h2>
          </div>
          <p className="projects-intro">
            A collection of learning projects exploring useful workflows, thoughtful interfaces, and practical technology.
          </p>
        </div>
        <div className="projects-controls">
          <div className="project-filters" role="group" aria-label="Filter projects by category">
            {categories.map((category) => (
              <button
                className={`project-filter${activeCategory === category ? ' project-filter-active' : ''}`}
                type="button"
                key={category}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <label className="project-search">
            <Search size={17} aria-hidden="true" />
            <span className="visually-hidden">Search projects</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search projects or technologies"
            />
            <SlidersHorizontal size={15} aria-hidden="true" />
          </label>
        </div>
        <p className="project-results" aria-live="polite">
          {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
        </p>
        {filteredProjects.length > 0 ? (
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <ProjectCard project={project} index={projects.indexOf(project)} key={project.id} />
            ))}
          </div>
        ) : (
          <div className="projects-empty">
            <p>No projects match that search.</p>
            <button
              className="project-reset"
              type="button"
              onClick={() => {
                setActiveCategory('All')
                setQuery('')
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default Projects
