// All editable content lives here. Components never need touching to add your info.

const profilePhoto = new URL('./Images/Hero Image.png', import.meta.url).href
const questionMasterImage = new URL('./Images/Question Master.JPG', import.meta.url).href
const expenseFlowImage = new URL('./Images/Expenseflow.JPG', import.meta.url).href
const blinkWebImage = new URL('./Images/Blinkweb.JPG', import.meta.url).href

export const profile = {
  name: 'Favour Echem',
  first: 'Favour',
  last: 'Echem',
  status: 'Open to work',
  role: 'Frontend developer',
  email: 'favoure1231@gmail.com',
  photo: profilePhoto,
  bio: 'I’m a Frontend Developer passionate about building responsive, intuitive, and visually appealing web applications. I specialize in React and modern web technologies, turning ideas into seamless user experiences with clean, maintainable code.',
  github: 'https://github.com/sct-iron',
  linkedin: 'www.linkedin.com/in/favour-echem-5b4263280',
}

export type Project = {
  title: string
  year: string
  description: string
  tags: string[]
  img?: string 
  live?: string
  code?: string
}

export const projects: Project[] = [
  { title: 'Question Master', year: '2026', description: 'Question Master solves the fragmented process of creating quizzes, administering timed assessments, manually marking essay answers, and sharing results. It brings these tasks into one role-based platform, giving administrators tools to manage assessments and students a straightforward way to take quizzes and review released results.', tags: ['React', 'JavaScript', 'Firebase'], img: questionMasterImage, live: 'https://question-master01.vercel.app/', code: 'https://github.com/Sct-Iron/Question-Master' },
  { title: 'Expense Flow', year: '2025', description: 'Expense Flow is a modern personal finance and expense-tracking web application designed to help users manage their spending, monitor income, and stay within budget. The app includes secure user authentication, real-time data persistence, and an intuitive dashboard for tracking transactions, analysing financial trends, and improving money management habits.', tags: ['React', 'JavaScript', 'Firebase', 'REST API'], img: expenseFlowImage, live: '#', code: '#' },
  { title: 'BlinkWeb', year: '2026', description: 'BlinkWeb is a browser-first photo-sharing app for capturing, editing, and sharing temporary moments through view-once Blinks and Stories. Built with React, TypeScript, and Firebase authentication, Supabase and Cloudflare services. It includes protected routes, Google sign-in, admin invitation handling, and a clean, responsive interface for monitoring key business metrics.', tags: ['React', 'Typescript', 'REST APIs', 'Tanstack Query', 'Firebase', 'Supabase', 'Cloudflare'], img: blinkWebImage, live: 'https://blink-web01.vercel.app/', code: 'https://github.com/Sct-Iron/BlinkWeb' },
]

export const stack = [
  { title: 'Building with', note: 'Daily tools', items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'TypeScript', 'Git', 'REST APIs','TanStack Query','Firebase', 'Supabase', 'Cloudflare'], now: false },
  { title: 'Learning now', note: 'In progress', items: ['Next.js'], now: true },
  { title: 'Next up', note: 'On the list', items: ['Tailwind CSS', 'Backend development', 'Python'], now: false },
]
