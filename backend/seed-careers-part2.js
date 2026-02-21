// Additional careers to append to the main seed file
const additionalCareers = [
  {
    title: 'Defence Officer (Army/Navy/Airforce)',
    description: 'Serve the nation in armed forces. Responsible for national security, defense operations, and protecting the country.',
    stream: ['Any'],
    duration: '4 years training',
    category: 'Government',
    requiredEducationLevel: '12th',
    averageSalary: '₹50,000 - ₹2,00,000/month',
    jobOpportunities: [
      'Army Officer',
      'Navy Officer',
      'Air Force Officer',
      'Military Intelligence',
      'Defense Attaché',
      'Training Instructor'
    ],
    topCompanies: [
      'Indian Army', 'Indian Navy', 'Indian Air Force', 'Coast Guard',
      'Defense Research', 'Military Intelligence'
    ],
    roadmap: [
      {
        stageTitle: 'Complete 12th',
        educationLevel: 'Intermediate (12th)',
        entranceExams: [],
        requiredSkills: ['Physical Fitness', 'Leadership', 'Discipline', 'General Knowledge'],
        alternatives: [],
        certifications: [],
        internshipSuggestions: ['NCC (National Cadet Corps)', 'Sports activities', 'Leadership camps'],
        timeline: '2 years',
        description: 'Complete 12th in any stream. Focus on physical fitness and leadership qualities. NCC participation is highly beneficial.',
        order: 1
      },
      {
        stageTitle: 'Prepare Defence Exams (NDA/CDS/SSC)',
        educationLevel: '12th Pass / Graduate',
        entranceExams: ['NDA (National Defence Academy)', 'CDS (Combined Defence Services)', 'AFCAT', 'SSC (Short Service Commission)'],
        requiredSkills: ['Physical Fitness & Discipline', 'General Knowledge', 'Mathematics', 'English', 'Current Affairs'],
        alternatives: ['Technical Entry Scheme', 'University Entry Scheme'],
        certifications: ['NCC C Certificate (advantageous)'],
        internshipSuggestions: [],
        timeline: '6 months - 1 year preparation',
        description: 'NDA after 12th for permanent commission. CDS/AFCAT after graduation. Maintain excellent physical fitness standards.',
        order: 2
      },
      {
        stageTitle: 'Training & Commission',
        educationLevel: 'Professional/Postgraduate Degree',
        entranceExams: [],
        requiredSkills: ['Military Training', 'Weapon Handling', 'Strategy', 'Leadership', 'Team Management'],
        alternatives: [],
        certifications: ['Military training certifications', 'Specialized warfare courses'],
        internshipSuggestions: [],
        timeline: '3-4 years training',
        description: 'Undergo rigorous military training at NDA/IMA/OTA/Naval Academy/Air Force Academy. Get commissioned as officer.',
        order: 3
      },
      {
        stageTitle: 'Service & Advancement',
        educationLevel: 'Advanced / Specialization',
        entranceExams: [],
        requiredSkills: ['Strategic Planning', 'Command', 'Crisis Management', 'International Relations'],
        alternatives: [],
        certifications: ['Staff College', 'War College', 'International military courses'],
        internshipSuggestions: [],
        timeline: 'Career progression',
        description: 'Serve in various capacities and advance through ranks. Opportunities for specialized training and international postings.',
        order: 4
      }
    ]
  },
  {
    title: 'PSU Engineer',
    description: 'Engineering jobs in public sector units like BHEL, NTPC, ONGC. Work on large-scale infrastructure and industrial projects.',
    stream: ['MPC'],
    duration: '4 years B.Tech',
    category: 'Engineering',
    requiredEducationLevel: '12th',
    averageSalary: '₹50,000 - ₹1,50,000/month',
    jobOpportunities: [
      'PSU Engineer',
      'Project Engineer',
      'Maintenance Engineer',
      'Design Engineer',
      'Operations Manager',
      'Technical Manager'
    ],
    topCompanies: [
      'BHEL', 'NTPC', 'ONGC', 'IOCL', 'GAIL', 'Coal India',
      'Power Grid', 'SAIL', 'HAL', 'BEL'
    ],
    roadmap: [
      {
        stageTitle: 'Complete 12th Science (PCM)',
        educationLevel: 'Intermediate (12th)',
        entranceExams: [],
        requiredSkills: ['Mathematics', 'Physics', 'Chemistry', 'Problem Solving'],
        alternatives: ['Diploma in Engineering'],
        certifications: [],
        internshipSuggestions: [],
        timeline: '2 years',
        description: 'Complete 12th with Physics, Chemistry, and Mathematics (PCM). Maintain good percentage for engineering entrance.',
        order: 1
      },
      {
        stageTitle: 'Complete B.Tech in Relevant Branch',
        educationLevel: "Bachelor's Degree",
        entranceExams: ['JEE Main', 'JEE Advanced', 'State Engineering Exams'],
        requiredSkills: ['Engineering Knowledge & Problem Solving', 'Technical Skills', 'Mathematics', 'Computer Skills'],
        alternatives: ['Diploma to B.Tech lateral entry'],
        certifications: ['AutoCAD', 'MATLAB', 'Industry-specific software'],
        internshipSuggestions: ['PSU internships', 'Industrial training', 'Manufacturing plants'],
        timeline: '4 years',
        description: 'Complete B.Tech in Mechanical, Electrical, Civil, or other core engineering branches from recognized institution.',
        order: 2
      },
      {
        stageTitle: 'Qualify GATE / PSU Recruitment Exams',
        educationLevel: 'Graduate',
        entranceExams: ['GATE (Graduate Aptitude Test in Engineering)', 'PSU-specific recruitment exams'],
        requiredSkills: ['Core Engineering Expertise', 'Technical Knowledge', 'Aptitude', 'General Awareness'],
        alternatives: ['Campus placements', 'Private sector jobs', 'M.Tech'],
        certifications: ['Professional engineering certifications'],
        internshipSuggestions: [],
        timeline: '6 months - 1 year preparation',
        description: 'GATE score is used for PSU recruitment. Many PSUs also conduct their own recruitment exams. Maintain good GATE score.',
        order: 3
      },
      {
        stageTitle: 'PSU Career & Growth',
        educationLevel: 'Professional',
        entranceExams: [],
        requiredSkills: ['Project Management', 'Technical Leadership', 'Safety Standards', 'Quality Control'],
        alternatives: ['Higher studies', 'Management roles', 'Consulting'],
        certifications: ['PMP', 'Six Sigma', 'Safety certifications', 'Quality management'],
        internshipSuggestions: [],
        timeline: 'Career progression',
        description: 'Work on large-scale projects in PSUs. Progress to senior technical and managerial positions.',
        order: 4
      }
    ]
  },
  {
    title: 'IT & Technology Professional',
    description: 'Software developer, IT analyst, or technology specialist. Work on software development, system analysis, and technology solutions.',
    stream: ['MPC', 'Any'],
    duration: '3-4 years',
    category: 'Technology',
    requiredEducationLevel: '12th',
    averageSalary: '₹30,000 - ₹1,50,000/month',
    jobOpportunities: [
      'Software Developer',
      'IT Analyst',
      'System Administrator',
      'Database Administrator',
      'Network Engineer',
      'DevOps Engineer',
      'Full Stack Developer'
    ],
    topCompanies: [
      'TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'Cognizant',
      'Google', 'Microsoft', 'Amazon', 'Accenture'
    ],
    roadmap: [
      {
        stageTitle: 'Complete 12th',
        educationLevel: 'Intermediate (12th)',
        entranceExams: [],
        requiredSkills: ['Mathematics', 'Logical Reasoning', 'Computer Basics', 'Problem Solving'],
        alternatives: [],
        certifications: ['Basic programming courses'],
        internshipSuggestions: ['Coding bootcamps', 'Online programming courses'],
        timeline: '2 years',
        description: 'Complete 12th preferably with Mathematics. Start learning basic programming early.',
        order: 1
      },
      {
        stageTitle: 'Complete B.Tech/BCA/B.Sc IT',
        educationLevel: "Bachelor's Degree",
        entranceExams: ['JEE Main', 'State Engineering Exams', 'University entrance exams'],
        requiredSkills: ['Programming & IT Skills', 'Data Structures', 'Algorithms', 'Database Management', 'Web Development'],
        alternatives: ['BCA', 'B.Sc Computer Science', 'Diploma in IT'],
        certifications: ['Java', 'Python', 'Web Development', 'Cloud Computing'],
        internshipSuggestions: ['IT companies', 'Software development', 'Web development projects', 'Open source contributions'],
        timeline: '3-4 years',
        description: 'Complete degree in Computer Science, IT, or related field. Focus on practical programming skills and projects.',
        order: 2
      },
      {
        stageTitle: 'Prepare Campus Placements / Aptitude Tests',
        educationLevel: 'Final Year / Graduate',
        entranceExams: ['Campus placement tests', 'Company-specific aptitude tests', 'Coding interviews'],
        requiredSkills: ['Data Structures & Algorithms', 'Problem Solving', 'Communication', 'Technical Interview Skills'],
        alternatives: ['Off-campus placements', 'Freelancing', 'Startup jobs'],
        certifications: ['Full Stack Development', 'Cloud certifications (AWS/Azure)', 'Specialized technology stacks'],
        internshipSuggestions: ['Summer internships', 'Part-time development work', 'Freelance projects'],
        timeline: '6 months - 1 year',
        description: 'Prepare for campus placements with focus on DSA, system design, and project portfolio. Practice coding on platforms like LeetCode.',
        order: 3
      },
      {
        stageTitle: 'IT Career & Specialization',
        educationLevel: 'Professional',
        entranceExams: [],
        requiredSkills: ['Advanced Programming', 'System Design', 'Architecture', 'Team Leadership', 'Agile Methodologies'],
        alternatives: ['Product Management', 'Technical Writing', 'Entrepreneurship', 'Consulting'],
        certifications: ['Solution Architect', 'DevOps', 'Cloud Architect', 'Scrum Master', 'PMP'],
        internshipSuggestions: [],
        timeline: 'Career progression',
        description: 'Specialize in areas like Full Stack, DevOps, Cloud, AI/ML, or Cybersecurity. Progress to senior technical or leadership roles.',
        order: 4
      }
    ]
  }
];

// Export for use
export default additionalCareers;
