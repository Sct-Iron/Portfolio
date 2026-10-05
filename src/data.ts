// All editable content lives here. Components never need touching to add your info.

export const profile = {
  name: 'Favour Echem',
  first: 'Favour',
  last: 'Echem',
  tagline: "I'm a frontend developer building fast, accessible interfaces with React and TypeScript.",
  status: 'Open to work',
  role: 'Frontend developer',
  email: 'you@example.com',
  photo: '', // e.g. '/me.jpg' (put the file in /public)
  bio: 'Write your bio here. Keep it to three or four sentences, in your own voice.',
  github: 'https://github.com/',
  linkedin: 'https://linkedin.com/',
}

export type Project = {
  title: string
  year: string
  description: string
  tags: string[]
  img?: string // e.g. '/projects/one.png' (put in /public/projects)
  live?: string
  code?: string
}

export const projects: Project[] = [
  { title: 'Project title', year: '2026', description: 'One or two sentences on the problem you solved and the result.', tags: ['React', 'TypeScript'], live: '#', code: '#' },
  { title: 'Project title', year: '2026', description: 'One or two sentences on the problem you solved and the result.', tags: ['HTML5', 'CSS3', 'JavaScript'], live: '#', code: '#' },
  { title: 'Project title', year: '2025', description: 'One or two sentences on the problem you solved and the result.', tags: ['React', 'REST APIs'], live: '#', code: '#' },
]

export const stack = [
  { title: 'Building with', note: 'Daily tools', items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'TypeScript', 'Git', 'REST APIs'], now: false },
  { title: 'Learning now', note: 'In progress', items: ['Next.js'], now: true },
  { title: 'Next up', note: 'On the list', items: ['Tailwind CSS', 'Backend development'], now: false },
]
