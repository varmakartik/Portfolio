import { personalInfo } from './personalInfo'
import { experiences } from './experience'
import { projects } from './projects'
import { educationList } from './education'
import { allSkills } from './skills'
import { products } from './products'
import { freelanceServices } from './freelance'
import { designs } from './designs'

export const welcomeMessage = {
  role: 'assistant',
  text: 'Looking for something? Ask about Kartik’s projects, experience, skills, or how to get in touch.',
}

export function getPortfolioReply(input, pageContext) {
  const question = input.toLowerCase().trim()
  if (/\b(this section|this page|these experiences|these projects|what am i looking at|about this|here)\b/.test(question)) {
    const sectionQuestions = {
      hero: 'about Kartik',
      experience: 'experience',
      skills: 'skills',
      products: 'products',
      projects: 'projects',
      design: 'ui design',
      github: 'github',
      'ai-lab': 'creative lab',
      notes: 'how he thinks',
      education: 'education',
      freelance: 'freelance',
      contact: 'contact',
    }
    const sectionQuestion = sectionQuestions[pageContext?.section_id]
    if (sectionQuestion) return getPortfolioReply(sectionQuestion)
  }
  if (/\b(art|creative|lab|images|videos|films)\b/.test(question)) return { text: 'The AI Creative Lab holds Kartik’s AI-generated images, each with the prompt behind it. Short films and experiments are in progress.', link: '/ai-lab', label: 'Visit the creative lab' }
  if (/\b(github|contributions|commits)\b/.test(question)) return { text: 'Explore Kartik’s GitHub contribution calendar and public repositories in the activity section.', link: '#github', label: 'See GitHub activity' }
  if (/\b(freelance|freelancer|freelancing|services?)\b/.test(question)) return { text: `Kartik takes on freelance work alongside his full-time role: ${freelanceServices.map(item => item.title).join(', ')}. Send him a few lines about what you need.`, link: '#freelance', label: 'See freelance services' }
  if (/\be[- ]?receipts? central\b/.test(question)) return { text: `${products.central.title}: ${products.central.description}`, link: '#products', label: 'See the products' }
  if (/\be[- ]?receipts?\b/.test(question)) return { text: `${products.receipt.title}: ${products.receipt.description}`, link: '#products', label: 'See the products' }
  if (/\b(ui|ux|designs?|designer|figma)\b/.test(question)) return { text: `Kartik has designed and coded ten working interface concepts: ${designs.map(item => item.title).join(', ')}. You can try each one.`, link: '/design', label: 'Try the designs' }
  if (/\b(thinks?|learn(s|ed|ing)?|curious|debug(s|ging)?)\b/.test(question)) return { text: 'Kartik likes to find out why something works before building it. The “How I think” section covers four real problems he worked through and what each one taught him.', link: '#notes', label: 'See how he thinks' }
  if (/\bproducts?\b/.test(question)) return { text: `Products Kartik has developed: ${Object.values(products).map(item => item.title).join(', ')}. Ask about one by name to learn more.`, link: '#products', label: 'See the products' }
  const project = projects.find(item => question.includes(item.title.toLowerCase()))
  if (project) return { text: `${project.title} — ${project.description}\nBuilt with ${project.tags.join(', ')}.`, link: '#projects', label: 'Explore projects' }
  if (/\b(resume|cv)\b/.test(question)) return { text: 'You can download Kartik’s resume here, including his experience, education, and technical skills.', link: personalInfo.resumeUrl, label: 'Download resume', download: true }
  if (/\b(contact|email|hire|hiring|available|availability|connect)\b/.test(question)) return { text: `${personalInfo.availability}. You can reach him at ${personalInfo.email}. He’s based in ${personalInfo.location}.`, link: '#contact', label: 'Let’s connect' }
  if (/\b(journey|experience|work|job|internships?|career|full[ -]?time)\b/.test(question)) {
    const current = experiences.find(item => item.type === 'Full-time' && item.endDate === 'Present')
    const internships = experiences.filter(item => item.type === 'Internship' && item.endDate !== 'Present')
    return { text: `Kartik works full-time as a ${current.role} at ${current.company}. He completed ${internships.length} internships before this job: ${internships.map(item => item.company).join(', ')}.`, link: '#experience', label: 'Explore the journey' }
  }
  if (/\b(project|projects|built|building|portfolio)\b/.test(question)) return { text: `A few things Kartik has built: ${projects.map(item => item.title).join(', ')}. Ask me about a project by name to learn more.`, link: '#projects', label: 'See the projects' }
  if (/\b(skill|skills|stack|tech|technologies|react|backend|frontend|code|coding)\b/.test(question)) return { text: `His toolkit includes ${[...new Set(allSkills.map(item => item.name))].slice(0, 16).join(', ')}. Explore the skills section for the full stack, including databases, AI tools, and deployment.`, link: '#skills', label: 'Explore the toolkit' }
  if (/\b(education|degree|college|study|studied|gpa)\b/.test(question)) return { text: `${educationList[0].degree} at ${educationList[0].institution}, ${educationList[0].university}. GPA: ${educationList[0].gpa}.`, link: '#education', label: 'Education & credentials' }
  if (/\b(hello|hi|hey|about|who|info|kartik)\b/.test(question)) return { text: `${personalInfo.name} is a ${personalInfo.role} based in ${personalInfo.location}. ${personalInfo.shortBio}`, link: '#experience', label: 'Meet Kartik' }
  return { text: 'I can help with the information in this portfolio: projects, skills, experience, education, a resume, or contact details. Try “What projects has Kartik built?”' }
}
