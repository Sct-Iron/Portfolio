import { useEffect, useRef, useState } from 'react'
import { profile } from '../data'

const navigationItems = [
  { label: 'Work', href: '#work', sectionId: 'work' },
  { label: 'About', href: '#about', sectionId: 'about' },
  { label: 'Stack', href: '#stack', sectionId: 'stack' },
  { label: 'Get in touch', href: '#contact', sectionId: 'contact' },
] as const

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const wasOpenRef = useRef(false)

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 24)

    updateScrolled()
    window.addEventListener('scroll', updateScrolled, { passive: true })

    return () => window.removeEventListener('scroll', updateScrolled)
  }, [])

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return

    const sections = ['top', ...navigationItems.map(item => item.sectionId)]
      .map(id => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)
    const visibleSections = new Set<string>()
    const links = document.querySelectorAll<HTMLAnchorElement>('.site-header a[href^="#"]')

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visibleSections.add(entry.target.id)
        else visibleSections.delete(entry.target.id)
      }

      const activationLine = window.innerHeight * 0.2
      const activeSection = sections
        .filter(section => visibleSections.has(section.id))
        .sort((first, second) =>
          Math.abs(first.getBoundingClientRect().top - activationLine)
          - Math.abs(second.getBoundingClientRect().top - activationLine),
        )[0]
      if (!activeSection) return

      for (const link of links) {
        if (link.hash === `#${activeSection.id}`) link.setAttribute('aria-current', 'true')
        else link.removeAttribute('aria-current')
      }
    }, { rootMargin: '-20% 0px -65% 0px' })

    sections.forEach(section => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) menuButtonRef.current?.focus()
      wasOpenRef.current = false
      return
    }

    wasOpenRef.current = true
    const nav = navRef.current
    if (!nav) return

    const getFocusableElements = () =>
      nav.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
    const focusFrame = requestAnimationFrame(() => getFocusableElements()[0]?.focus())

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        return
      }

      if (event.key !== 'Tab' || getComputedStyle(nav).position !== 'fixed') return

      const focusableElements = getFocusableElements()
      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (!firstElement || !lastElement) {
        event.preventDefault()
      } else if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      cancelAnimationFrame(focusFrame)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  const closeMenu = () => setOpen(false)
  const dataOpen = open ? 'true' : 'false'

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header" data-scrolled={scrolled ? 'true' : 'false'}>
        <a className="brand" href="#top" aria-label={`${profile.name}, home`}>
          {profile.name}
        </a>
        <nav
          ref={navRef}
          className="main-nav"
          id="main-navigation"
          aria-label="Main"
          data-open={dataOpen}
        >
          {navigationItems.map(item => (
            <a
              key={item.sectionId}
              className={item.sectionId === 'contact' ? 'btn' : undefined}
              href={item.href}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(current => !current)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>
      <div
        className="nav-overlay"
        data-open={dataOpen}
        aria-hidden="true"
        onClick={closeMenu}
      />
    </>
  )
}
