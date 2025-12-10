import { ExperienceItem, Project, Service, Skill } from './types';
import { BookOpen, Compass, HardHat, Layout, Monitor, Users } from 'lucide-react';

export const PERSONAL_DETAILS = {
  name: "Er. Shiva Bhandari",
  title: "Civil Engineer & Educator",
  email: "shiva.bhandari.np@gmail.com",
  phone: "+977 9867001005",
  location: "Kawasoti, Nepal",
  linkedin: "https://linkedin.com/in/shiva-bhandari-placeholder", // Placeholder
  about: "I am a Civil Engineer graduated from Tribhuvan University, Thapathali Campus (2025). Energetic and passionate, I thrive on learning and applying engineering principles to solve real-world problems. My strength lies in teamwork and management, currently utilized in my role as a Technical Faculty teacher.",
  dob: "2003-02-19",
};

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'DPR of Chhaling Road Section',
    category: 'Infrastructure',
    location: 'Changunaryan Municipality - 5, Kharipati',
    image: 'https://i.postimg.cc/cJzh4GS5/Whats-App-Image-2025-12-10-at-20-31-47-faf1bbac.jpg', // Updated specific image
    description: 'Detailed Project Report (DPR) for the Chhaling Road Section near the Army Building. Involved surveying, pavement design, and cost estimation.',
    role: 'Surveyor & Designer',
    year: '2024',
    challenges: 'Navigating complex terrain near the Army Building requiring precise boundary adjustments.',
    solutions: ' utilized total station surveying for high accuracy and Civil 3D for alignment optimization.',
    techStack: ['AutoCAD Civil 3D', 'Total Station', 'Excel', 'GIS']
  },
  {
    id: '2',
    title: 'Residential Structural Analysis',
    category: 'Structural',
    location: 'Kathmandu, Nepal',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1000&auto=format&fit=crop',
    description: 'Seismic analysis and structural design of a 3-storey residential building utilizing RCC frame structure.',
    role: 'Student Engineer',
    year: '2023',
    techStack: ['SAP2000', 'AutoCAD', 'ETABS']
  },
  {
    id: '3',
    title: 'Technical Education Initiative',
    category: 'Management',
    location: 'Janata Madhyamik Vidhyalaya, Kawasoti',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1000&auto=format&fit=crop',
    description: 'Curriculum planning and practical lab setup for Civil Engineering Diploma students.',
    role: 'Instructor',
    year: '2025 - Present',
    techStack: ['Teaching', 'Lab Management', 'Mentorship']
  }
];

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Structural Analysis',
    description: 'Design and analysis of residential and commercial structures ensuring safety and stability.',
    iconName: 'Layout'
  },
  {
    id: '2',
    title: 'Surveying & Mapping',
    description: 'Topographic surveys, land plotting, and alignment fixing using modern equipment.',
    iconName: 'Compass'
  },
  {
    id: '3',
    title: 'Project Management',
    description: 'Planning, executing, and overseeing construction projects to ensure timely completion.',
    iconName: 'HardHat'
  },
  {
    id: '4',
    title: 'AutoCAD Drafting',
    description: 'Professional 2D and 3D architectural and structural drawings.',
    iconName: 'Monitor'
  },
  {
    id: '5',
    title: 'Technical Education',
    description: 'Workshops and tutoring for engineering students in diploma and pre-diploma levels.',
    iconName: 'BookOpen'
  },
  {
    id: '6',
    title: 'Team Leadership',
    description: 'Coordinating teams for fieldwork and construction supervision.',
    iconName: 'Users'
  }
];

export const SKILLS: Skill[] = [
  { name: 'AutoCAD & Civil 3D', level: 90, category: 'Software' },
  { name: 'Structural Analysis (SAP2000)', level: 80, category: 'Software' },
  { name: 'Surveying', level: 85, category: 'Technical' },
  { name: 'Project Management', level: 75, category: 'Technical' },
  { name: 'Teaching & Mentorship', level: 95, category: 'Soft Skills' },
  { name: 'Teamwork & Leadership', level: 90, category: 'Soft Skills' },
  { name: 'English Fluency', level: 85, category: 'Soft Skills' },
  { name: 'MS Office Suite', level: 90, category: 'Software' },
];

export const TIMELINE: ExperienceItem[] = [
  {
    id: '1',
    role: 'Technical Faculty (Civil Engineering)',
    organization: 'Janata Madhyamik Vidhyalaya, Kawasoti',
    period: '2025 - Present',
    description: 'Teaching Civil Engineering Diploma and Pre-Diploma students. Managing practical labs and guiding students in project work.',
    type: 'work'
  },
  {
    id: '2',
    role: 'BE Civil Engineering',
    organization: 'Thapathali Campus, Tribhuvan University',
    period: 'Completed Aug 2025',
    description: 'Graduated with First Division. Focused on Structural Engineering and Transportation.',
    type: 'education'
  },
  {
    id: '3',
    role: '+2 Science',
    organization: 'Madhyabindu Multiple Campus (TU Affiliated)',
    period: 'Completed 2020',
    description: 'Achieved CGPA 3.54.',
    type: 'education'
  },
  {
    id: '4',
    role: 'SEE',
    organization: 'Siddhartha Boarding Secondary School',
    period: 'Completed 2018',
    description: 'Achieved 3.75 GPA.',
    type: 'education'
  },
  {
    id: '5',
    role: 'Computer Training (9 Months)',
    organization: 'Technical Institute',
    period: '2019',
    description: 'Certification in advanced computer applications and programming basics.',
    type: 'certification'
  }
];