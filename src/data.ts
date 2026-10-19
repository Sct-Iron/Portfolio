// All editable content lives here. Components never need touching to add your info.

const profilePhoto = new URL('./Images/Hero Image.png', import.meta.url).href
const questionMasterImage = new URL('./Images/Question Master.JPG', import.meta.url).href
const expenseFlowImage = new URL('./Images/Expenseflow.JPG', import.meta.url).href

export const profile = {
  name: 'Favour Echem',
  first: 'Favour',
  last: 'Echem',
  status: 'Open to work',
  role: 'Frontend developer',
  email: 'favoure1231@gmail.com',
  photo: profilePhoto,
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
  { title: 'Question Master', year: '2026', description: 'Question Master solves the fragmented process of creating quizzes, administering timed assessments, manually marking essay answers, and sharing results. It brings these tasks into one role-based platform, giving administrators tools to manage assessments and students a straightforward way to take quizzes and review released results.', tags: ['React', 'JavaScript', 'Firebase'], img: questionMasterImage, live: 'https://question-master01.vercel.app/', code: 'https://github.com/Sct-Iron/Question-Master' },
  { title: 'Expense Flow', year: '2025', description: 'Expense Flow is a modern personal finance and expense-tracking web application designed to help users manage their spending, monitor income, and stay within budget. The app includes secure user authentication, real-time data persistence, and an intuitive dashboard for tracking transactions, analysing financial trends, and improving money management habits.', tags: ['React', 'JavaScript', 'Firebase', 'REST API'], img: expenseFlowImage, live: '#', code: '#' },
  { title: 'Connexd', year: '2026', description: 'One or two sentences on the problem you solved and the result.', tags: ['React', 'REST APIs'], img: './Images/Project Title.JPG', live: '#', code: '#' },
]

export const stack = [
  { title: 'Building with', note: 'Daily tools', items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'TypeScript', 'Git', 'REST APIs'], now: false },
  { title: 'Learning now', note: 'In progress', items: ['Next.js'], now: true },
  { title: 'Next up', note: 'On the list', items: ['Tailwind CSS', 'Backend development'], now: false },
]
