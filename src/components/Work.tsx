import { useEffect, useRef, useState } from 'react'
import { projects, type Project } from '../data'
import { useReveal } from '../hooks'

function Peek({ hover }: { hover: Project | null }) {
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const hasHoverSupport = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!hasHoverSupport || prefersReducedMotion) return

    let x = 0
    let y = 0
    let cx = 0
    let cy = 0
    let frameId = 0

    const handleMouseMove = (event: MouseEvent) => {
      x = event.clientX + 24
      y = event.clientY + 24
    }

    const tick = () => {
      cx += (x - cx) * 0.14
      cy += (y - cy) * 0.14

      if (elementRef.current) {
        elementRef.current.style.transform = `translate(${cx}px, ${cy}px)`
      }

      frameId = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', handleMouseMove)
    tick()

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <div
      id="peek"
      ref={elementRef}
      className="mono"
      aria-hidden="true"
      style={{
        opacity: hover ? 1 : 0,
        backgroundImage: hover?.img ? `url("${hover.img}")` : 'none',
      }}
    >
      {hover && !hover.img && 'Screenshot'}
    </div>
  )
}

type ProjectRowProps = {
  project: Project
  id: string
  isOpen: boolean
  onToggle: () => void
  onHover: (project: Project | null) => void
}

function ProjectLink({ href, label }: { href?: string; label: string }) {
  if (!href) return null

  return <a href={href}>{label}</a>
}

function ProjectRow({ project, id, isOpen, onToggle, onHover }: ProjectRowProps) {
  const reveal = useReveal<HTMLDivElement>()
  const projectLinks = [
    { href: project.live, label: 'Live site' },
    { href: project.code, label: 'Code' },
  ]

  return (
    <div ref={reveal} className="rv">
      <article className={`proj${isOpen ? ' open' : ''}`}>
        <button
          className="bar"
          aria-expanded={isOpen}
          aria-controls={id}
          onClick={() => {
            onToggle()
            onHover(null)
          }}
          onMouseEnter={() => !isOpen && onHover(project)}
          onMouseLeave={() => onHover(null)}
        >
          <h3>{project.title}</h3>
          <span className="mono">{project.year}</span>
          <span className="plus" aria-hidden="true" />
        </button>

        <div className="more" id={id}>
          <div inert={!isOpen}>
            <div className="pgrid">
              <div className={`media mono${project.img ? ' has-image' : ''}`}>
                {project.img ? (
                  <img src={project.img} alt={`${project.title} screenshot`} />
                ) : (
                  'Screenshot'
                )}
              </div>

              <div className="info">
                <p>{project.description}</p>

                <ul className="tags">
                  {project.tags.map((tag) => (
                    <li className="mono" key={tag}>
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="plinks">
                  {projectLinks.map(({ href, label }) => (
                    <ProjectLink key={label} href={href} label={label} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}

export default function Work() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [hover, setHover] = useState<Project | null>(null)

  const toggleProject = (index: number) => {
    setOpenIndex((currentIndex) => (currentIndex === index ? null : index))
  }

  return (
    <section className="s" id="work">
      <div className="head">
        <h2>Selected work</h2>
        <p className="ph">Click a project to open it. Edit projects in src/data.ts.</p>
      </div>

      <div className="rows">
        {projects.map((project, index) => (
          <ProjectRow
            key={project.title + project.year}
            id={`project-${index}`}
            project={project}
            isOpen={openIndex === index}
            onToggle={() => toggleProject(index)}
            onHover={setHover}
          />
        ))}
      </div>

      <Peek hover={hover} />
    </section>
  )
}
