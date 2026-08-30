import {
  BrainCircuit, Code2, Database, Figma, GitBranch, Globe2, LayoutPanelTop,
  Server, Users, Clock3, Search, ShieldCheck, ListChecks, CreditCard,
  Stethoscope, GraduationCap, Award, Trophy,
} from 'lucide-react'

export const navItems = ['About', 'Skills', 'Projects', 'Training', 'Certifications', 'Achievements', 'Education', 'Contact']

export const skills = [
  { title: 'Programming Languages', icon: Code2, items: ['Java', 'JavaScript', 'C', 'C++', 'Python'] },
  { title: 'Frontend', icon: LayoutPanelTop, items: ['HTML', 'CSS', 'React.js', 'Tailwind CSS'] },
  { title: 'Backend', icon: Server, items: ['Node.js', 'Express.js', 'REST APIs'] },
  { title: 'Databases', icon: Database, items: ['MySQL', 'MongoDB'] },
  { title: 'Tools', icon: GitBranch, items: ['Git', 'GitHub', 'Figma'] },
  { title: 'Soft Skills', icon: BrainCircuit, items: ['Problem Solving', 'Team Collaboration', 'Time Management', 'Analytical Thinking'] },
]

export const projects = [
  {
    name: 'Task Management System', date: 'Oct 2025 – Dec 2025', featured: true, icon: ListChecks,
    description: 'Developed a full-stack task management platform for creating, organizing, prioritizing, and tracking tasks with status, categories, and due dates.',
    features: ['Task creation', 'Task organization', 'Task prioritization', 'Task status tracking', 'Categories', 'Due dates', 'Search', 'Filtering', 'Sorting', 'Progress tracking', 'User-specific task access', 'JWT authentication', 'Protected routes', 'CRUD operations'],
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS', 'REST API', 'JWT'],
  },
  {
    name: 'Learning Management System', date: 'Sep 2025 – Oct 2025', icon: GraduationCap,
    description: 'Built a scalable full-stack LMS supporting 100+ users and 10+ courses across web platforms.',
    features: ['100+ users', '10+ courses', 'Secure authentication', 'Clerk integration', 'Two user roles', 'Session management', 'Stripe payment integration', '50+ successful test transactions', 'Course checkout scenarios', '20+ REST APIs', 'Users', 'Courses', 'Enrollments'],
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS', 'Clerk API', 'Stripe API'],
    metrics: ['100+ users', '10+ courses', '20+ APIs'],
  },
  {
    name: 'Clinic / Hospital Management System', date: 'Jan 2026 – Mar 2026', icon: Stethoscope,
    description: 'Developed a full-stack healthcare management platform for patient records, appointments, doctors, prescriptions, and billing workflows.',
    features: ['Patient records', 'Appointment scheduling', 'Doctor management', 'Prescriptions', 'Medical history', 'Billing/invoices', 'Role-based access control', 'Admin role', 'Doctor role', 'Receptionist role', 'Patient role', 'Secure authentication', 'REST APIs', 'Responsive dashboards', 'Role-specific workflows'],
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS', 'REST API', 'JWT'],
  },
]

export const certifications = [
  { title: 'Oracle Data Platform 2025 Certified Foundations Associate', issuer: 'Oracle University', date: 'Jun 2026' },
  { title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate', issuer: 'Oracle University', date: 'Jun 2026' },
  { title: 'Programming Fundamentals using Python – Part 1 and Part 2', issuer: 'Infosys Springboard', date: 'Mar 2026' },
]

export const achievements = [
  { value: 100, suffix: '+', label: 'Programming Problems', text: 'Solved 100+ programming problems on online coding platforms through regular practice.', icon: Code2 },
  { value: 100, suffix: ' Days', label: 'LeetCode Badge', text: 'Achieved the LeetCode 100 Days Badge through consistent daily problem solving.', icon: Award },
  { value: 10, prefix: 'Top ', label: 'Among 50+ Teams', text: 'Ranked Top 10 among 50+ teams in a college hackathon with an innovative web solution prototype.', icon: Trophy },
]

export const education = [
  { institution: 'Lovely Professional University', course: 'Bachelor of Technology – Computer Science and Engineering', location: 'Phagwara, Punjab', date: 'Aug 2026 – Present' },
  { institution: 'Narayana Junior College', course: 'Higher Secondary Education', score: '90%', location: 'Vizag, Andhra Pradesh', date: 'May 2023 – Mar 2025' },
  { institution: 'Narayana School', course: 'Secondary Education', score: '92%', location: 'Vizag, Andhra Pradesh' },
]

export const capabilityIcons = [Globe2, ShieldCheck, Search, Users, Clock3, CreditCard, Figma]
