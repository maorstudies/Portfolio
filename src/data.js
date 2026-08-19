export const profile = {
  name: 'Maor Sabatani',
  brand: 'maor.dev',
  email: 'maor.studies@gmail.com',
  phone: '058-401-4030',
  phoneHref: '+972584014030',
  location: 'Israel',
  github: 'https://github.com/maorstudies',
  linkedin: 'https://www.linkedin.com/in/maorsabatani/',
  resume: '/Maor_Resume.pdf',
  typed: ['Computer Vision Systems', 'Network Applications', 'Websites That Ship'],
}

export const skills = [
  { label: 'Languages', items: ['C', 'C++', 'Python', 'JavaScript'] },
  { label: 'Machine Learning', items: ['PyTorch', 'OpenCV', 'YOLOv8', 'ResNet'] },
  { label: 'Systems & Networking', items: ['Linux', 'Windows', 'TCP/IP', 'Sockets', 'Wireshark'] },
  { label: 'Backend & Tools', items: ['FastAPI', 'Docker', 'Git', 'CLion', 'Visual Studio'] },
  { label: 'Web', items: ['HTML', 'CSS', 'JavaScript', 'Shopify', 'WordPress'] },
]

export const spokenLanguages = ['Hebrew - Native', 'English - Fluent']

export const projects = [
  {
    title: 'AI Crime Detection System',
    tagline: 'Real-time violence detection from video and audio',
    description:
      'A multimodal detection system built end to end. A ResNet-18 classifier reached F1 0.855 on RWF-2000, paired with YOLOv8 person detection and a human-in-the-loop review step. Video and audio are fused into a rule-based event decision layer and served through a containerised API.',
    tags: ['Python', 'PyTorch', 'OpenCV', 'YOLOv8', 'FastAPI', 'Docker'],
    repo: 'https://github.com/maorstudies/Crime-Detection---HIT',
  },
  {
    title: 'Multi-Client Chat Application',
    tagline: 'TCP client-server chat built on raw sockets',
    description:
      'A chat application written in Python on top of TCP sockets, handling multiple concurrent clients and message routing. I verified protocol behaviour and connection handling with DNS and TCP traffic analysis in Wireshark rather than trusting the code to be right.',
    tags: ['Python', 'Sockets', 'TCP/IP', 'Wireshark'],
    repo: 'https://github.com/maorstudies/computer-networks-project',
  },
]

export const timeline = [
  {
    icon: 'cap',
    period: '2024 - PRESENT',
    title: 'B.Sc. in Computer Science',
    org: 'HIT - Holon Institute of Technology',
    bullets: ['GPA: 86.75', 'Data Structures, Algorithms, Computer Networking, OOP, Data Science.'],
  },
  {
    icon: 'shield',
    period: '2026',
    title: 'Optical Technician, Reserve Service',
    org: 'Israel Defense Forces',
    bullets: ['Maintenance and calibration of precision optical systems (certified OJT 07).'],
  },
  {
    icon: 'brief',
    period: '2023 - 2024',
    title: 'Technical Support Representative',
    org: 'Harel Insurance',
    bullets: [
      'Resolved complex technical inquiries end to end.',
      'Real-time problem-solving and data analysis in internal systems.',
    ],
  },
  {
    icon: 'shield',
    period: '2021 - 2023',
    title: 'Technical Specialist - Classified Naval Systems',
    org: 'Israeli Navy',
    bullets: [
      'Kept classified naval computing systems running at high availability.',
      'Real-time hardware and software support in a high-security environment.',
    ],
  },
  {
    icon: 'book',
    period: 'GRADUATED',
    title: 'High School Diploma',
    org: 'Full Matriculation',
    bullets: ['Physics and Graphic Design majors.'],
  },
]
