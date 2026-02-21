import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Career from './models/Career.js';

dotenv.config();

const connectDB = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB Connected');
};

// Complete career data based on provided JSON structure
const allCareers = [
  // 1. Doctor (MBBS/MD)
  {
    title: 'Doctor (MBBS/MD)',
    description: 'Medical professional diagnosing and treating patients. Pursue MBBS followed by optional MD/MS specialization for advanced medical practice.',
    stream: ['BiPC'],
    duration: '5.5 years + 3 years specialization',
    category: 'Medical',
    requiredEducationLevel: '12th',
    averageSalary: '₹50,000 - ₹2,00,000/month',
    jobOpportunities: ['General Physician', 'Specialist Doctor', 'Surgeon', 'Medical Officer', 'Hospital Administrator', 'Medical Researcher'],
    topCompanies: ['AIIMS', 'Apollo Hospitals', 'Fortis Healthcare', 'Max Healthcare', 'Manipal Hospitals', 'Government Hospitals'],
    roadmap: [
      {
        stageTitle: 'Complete 12th Science (PCB)',
        educationLevel: 'Intermediate (12th)',
        entranceExams: [],
        requiredSkills: ['Biology', 'Chemistry', 'Physics', 'Memory & Retention'],
        alternatives: [],
        certifications: [],
        internshipSuggestions: ['Hospital volunteering', 'Medical camps'],
        timeline: '2 years',
        description: 'Complete 12th with Physics, Chemistry, and Biology. Maintain 85%+ marks for NEET preparation.',
        order: 1
      },
      {
        stageTitle: 'Qualify NEET',
        educationLevel: '12th Pass',
        entranceExams: ['NEET UG'],
        requiredSkills: ['NCERT Mastery', 'Speed & Accuracy', 'Time Management'],
        alternatives: ['BDS (Dental)', 'BAMS (Ayurveda)', 'BHMS (Homeopathy)', 'Veterinary Science'],
        certifications: [],
        internshipSuggestions: [],
        timeline: '1-2 years preparation',
        description: 'National Eligibility cum Entrance Test for MBBS/BDS. Score 600+ for government colleges.',
        order: 2
      },
      {
        stageTitle: 'Complete MBBS',
        educationLevel: "Bachelor's Degree",
        entranceExams: [],
        requiredSkills: ['Medical Knowledge', 'Patient Care', 'Clinical Skills', 'Communication'],
        alternatives: [],
        certifications: ['BLS', 'ACLS', 'First Aid'],
        internshipSuggestions: ['Hospital rotations', 'Rural health programs', 'Medical camps'],
        timeline: '5.5 years (4.5 years + 1 year internship)',
        description: 'Complete MBBS with theoretical and practical clinical training.',
        order: 3
      },
      {
        stageTitle: 'Optional: MD/MS Specialization',
        educationLevel: 'Professional/Postgraduate Degree',
        entranceExams: ['NEET PG'],
        requiredSkills: ['Specialized Medical Knowledge', 'Research Skills', 'Advanced Clinical Skills'],
        alternatives: ['General Practice', 'Medical Officer jobs'],
        certifications: ['Specialty Board Certifications', 'Fellowship Programs'],
        internshipSuggestions: ['Specialty rotations', 'Research projects'],
        timeline: '3 years',
        description: 'Specialize in Internal Medicine, Surgery, Pediatrics, etc.',
        order: 4
      }
    ]
  },

  // 2. IAS Officer
  {
    title: 'IAS Officer',
    description: 'Indian Administrative Service officer for district administration and governance.',
    stream: ['Any'],
    duration: '4 years graduation + 1-2 years preparation',
    category: 'Government',
    requiredEducationLevel: 'Graduate',
    averageSalary: '₹56,000 - ₹2,50,000/month',
    jobOpportunities: ['District Collector', 'Secretary to Government', 'Joint Secretary', 'Cabinet Secretary'],
    topCompanies: ['Central Government', 'State Governments', 'Ministry offices', 'PMO'],
    roadmap: [
      {
        stageTitle: "Complete Bachelor's Degree",
        educationLevel: "Bachelor's Degree",
        entranceExams: [],
        requiredSkills: ['General Knowledge', 'Current Affairs', 'Reading Habit', 'Communication'],
        alternatives: [],
        certifications: [],
        internshipSuggestions: ['Government internships', 'NGO work', 'Policy research'],
        timeline: '3-4 years',
        description: 'Complete graduation in any discipline.',
        order: 1
      },
      {
        stageTitle: 'Prepare UPSC Civil Services Exam',
        educationLevel: 'Graduate',
        entranceExams: ['UPSC Prelims', 'UPSC Mains', 'UPSC Interview'],
        requiredSkills: ['General Studies & Current Affairs', 'Answer Writing', 'Interview Skills'],
        alternatives: ['State PSC', 'SSC CGL', 'Banking Exams'],
        certifications: [],
        internshipSuggestions: ['Administrative internships', 'Policy think tanks'],
        timeline: '1-2 years preparation',
        description: 'Study NCERT, choose optional subject, practice answer writing.',
        order: 2
      },
      {
        stageTitle: 'Training & Service',
        educationLevel: 'Advanced / Specialization',
        entranceExams: [],
        requiredSkills: ['Leadership', 'Public Administration', 'Policy Implementation', 'People Management'],
        alternatives: [],
        certifications: ['LBSNAA Training', 'Specialized courses'],
        internshipSuggestions: [],
        timeline: '2 years training + service',
        description: 'Training at LBSNAA and serve in administrative capacities.',
        order: 3
      }
    ]
  },

  // 3. IPS Officer
  {
    title: 'IPS Officer',
    description: 'Indian Police Service officer for law enforcement and police administration.',
    stream: ['Any'],
    duration: '4 years graduation + 1-2 years preparation',
    category: 'Government',
    requiredEducationLevel: 'Graduate',
    averageSalary: '₹56,000 - ₹2,50,000/month',
    jobOpportunities: ['Police Commissioner', 'DIG', 'IG', 'DGP', 'Intelligence Bureau', 'CBI Officer'],
    topCompanies: ['State Police', 'Central Police', 'Intelligence Bureau', 'CBI', 'RAW'],
    roadmap: [
      {
        stageTitle: "Complete Bachelor's Degree",
        educationLevel: "Bachelor's Degree",
        entranceExams: [],
        requiredSkills: ['General Knowledge', 'Physical Fitness', 'Leadership'],
        alternatives: [],
        certifications: [],
        internshipSuggestions: ['Police station visits', 'Law enforcement exposure'],
        timeline: '3-4 years',
        description: 'Complete graduation. Focus on physical fitness.',
        order: 1
      },
      {
        stageTitle: 'Prepare UPSC Civil Services Exam',
        educationLevel: 'Graduate',
        entranceExams: ['UPSC Prelims', 'UPSC Mains', 'UPSC Interview'],
        requiredSkills: ['Law & Public Policy', 'General Studies', 'Physical Fitness'],
        alternatives: ['State PSC', 'CAPF', 'State Police Services'],
        certifications: [],
        internshipSuggestions: [],
        timeline: '1-2 years preparation',
        description: 'Clear UPSC with IPS preference. Maintain fitness standards.',
        order: 2
      },
      {
        stageTitle: 'Training & Service',
        educationLevel: 'Advanced / Specialization',
        entranceExams: [],
        requiredSkills: ['Law Enforcement', 'Crisis Management', 'Investigation', 'Leadership'],
        alternatives: [],
        certifications: ['SVPNPA Training', 'Specialized police training'],
        internshipSuggestions: [],
        timeline: '2 years training + service',
        description: 'Training at SVPNPA followed by field postings.',
        order: 3
      }
    ]
  },

  // 4. Deputy Collector
  {
    title: 'Deputy Collector',
    description: 'State administrative officer for district administration and revenue.',
    stream: ['Any'],
    duration: '4 years graduation + 1-2 years preparation',
    category: 'Government',
    requiredEducationLevel: 'Graduate',
    averageSalary: '₹56,000 - ₹2,00,000/month',
    jobOpportunities: ['Deputy Collector', 'Tahsildar', 'Revenue Officer', 'District Development Officer'],
    topCompanies: ['State Revenue Departments', 'District Administration'],
    roadmap: [
      {
        stageTitle: "Complete Bachelor's Degree",
        educationLevel: "Bachelor's Degree",
        entranceExams: [],
        requiredSkills: ['General Knowledge', 'State Affairs', 'Administration'],
        alternatives: [],
        certifications: [],
        internshipSuggestions: ['District office internships', 'Revenue department'],
        timeline: '3-4 years',
        description: 'Complete graduation in any discipline.',
        order: 1
      },
      {
        stageTitle: 'Prepare State PSC Exam',
        educationLevel: 'Graduate',
        entranceExams: ['State PSC Exam'],
        requiredSkills: ['Administration & Revenue Knowledge', 'State History', 'Current Affairs'],
        alternatives: ['UPSC', 'SSC CGL'],
        certifications: [],
        internshipSuggestions: [],
        timeline: '1-2 years preparation',
        description: 'State PSC for administrative posts.',
        order: 2
      },
      {
        stageTitle: 'Training & Service',
        educationLevel: 'Professional',
        entranceExams: [],
        requiredSkills: ['Revenue Administration', 'Land Records', 'Public Dealing'],
        alternatives: [],
        certifications: ['State administrative training'],
        internshipSuggestions: [],
        timeline: 'Training + service',
        description: 'State training and district service.',
        order: 3
      }
    ]
  },

  // 5. Primary / Secondary Teacher
  {
    title: 'Primary / Secondary Teacher',
    description: 'Teaching students from grades 1-12 in schools.',
    stream: ['Any'],
    duration: '3-4 years B.Ed',
    category: 'Government',
    requiredEducationLevel: 'Graduate',
    averageSalary: '₹20,000 - ₹55,000/month',
    jobOpportunities: ['Primary Teacher', 'Secondary Teacher', 'Subject Teacher', 'School Principal'],
    topCompanies: ['Government Schools', 'Private Schools', 'CBSE Schools', 'International Schools'],
    roadmap: [
      {
        stageTitle: "Complete Bachelor's Degree",
        educationLevel: "Bachelor's Degree",
        entranceExams: [],
        requiredSkills: ['Subject Knowledge', 'Communication', 'Patience'],
        alternatives: ['Integrated B.Ed'],
        certifications: [],
        internshipSuggestions: ['School volunteering', 'Tutoring'],
        timeline: '3 years',
        description: 'Graduation in relevant subject.',
        order: 1
      },
      {
        stageTitle: 'Complete B.Ed',
        educationLevel: 'Professional/Postgraduate Degree',
        entranceExams: ['B.Ed Entrance'],
        requiredSkills: ['Teaching & Communication', 'Pedagogy', 'Classroom Management'],
        alternatives: ['D.El.Ed for primary'],
        certifications: ['Teaching methodology'],
        internshipSuggestions: ['Teaching practice'],
        timeline: '2 years',
        description: 'Bachelor of Education degree.',
        order: 2
      },
      {
        stageTitle: 'Qualify TET/CTET',
        educationLevel: 'Professional',
        entranceExams: ['TET', 'CTET'],
        requiredSkills: ['Teaching Skills', 'Subject Mastery', 'Child Development'],
        alternatives: ['Private school recruitment'],
        certifications: ['Subject certifications'],
        internshipSuggestions: [],
        timeline: 'Exam preparation',
        description: 'Teacher eligibility exams.',
        order: 3
      }
    ]
  },

  // 6. Bank PO/Clerk
  {
    title: 'Bank PO/Clerk',
    description: 'Financial operations and customer service in banks.',
    stream: ['Any'],
    duration: '3-4 years graduation',
    category: 'Commerce',
    requiredEducationLevel: 'Graduate',
    averageSalary: '₹25,000 - ₹50,000/month',
    jobOpportunities: ['Bank PO', 'Bank Clerk', 'Branch Manager', 'Credit Officer', 'Loan Officer'],
    topCompanies: ['SBI', 'HDFC Bank', 'ICICI Bank', 'PNB', 'Bank of Baroda', 'Axis Bank'],
    roadmap: [
      {
        stageTitle: "Complete Bachelor's Degree",
        educationLevel: "Bachelor's Degree",
        entranceExams: [],
        requiredSkills: ['Mathematics', 'General Awareness', 'Computer Knowledge'],
        alternatives: [],
        certifications: ['Computer courses', 'Accounting basics'],
        internshipSuggestions: ['Bank internships', 'Financial institutions'],
        timeline: '3 years',
        description: 'Graduation in any discipline.',
        order: 1
      },
      {
        stageTitle: 'Prepare IBPS / SSC Banking Exams',
        educationLevel: 'Graduate',
        entranceExams: ['IBPS PO', 'IBPS Clerk', 'SBI PO', 'SSC CGL'],
        requiredSkills: ['Financial & Analytical Skills', 'Quantitative Aptitude', 'Reasoning'],
        alternatives: ['Private bank recruitment', 'RBI Grade B'],
        certifications: ['Banking certifications'],
        internshipSuggestions: [],
        timeline: '6 months - 1 year',
        description: 'IBPS exams for bank jobs.',
        order: 2
      },
      {
        stageTitle: 'Banking Career',
        educationLevel: 'Professional',
        entranceExams: [],
        requiredSkills: ['Banking Operations', 'Customer Service', 'Financial Products'],
        alternatives: ['MBA Finance', 'CA', 'Financial Analyst'],
        certifications: ['JAIIB', 'CAIIB', 'CFP'],
        internshipSuggestions: [],
        timeline: 'Career progression',
        description: 'Progress to managerial positions.',
        order: 3
      }
    ]
  },

  // 7. Defence Officer
  {
    title: 'Defence Officer (Army/Navy/Airforce)',
    description: 'Serve in armed forces for national security and defense operations.',
    stream: ['Any'],
    duration: '4 years training',
    category: 'Government',
    requiredEducationLevel: '12th',
    averageSalary: '₹50,000 - ₹2,00,000/month',
    jobOpportunities: ['Army Officer', 'Navy Officer', 'Air Force Officer', 'Military Intelligence'],
    topCompanies: ['Indian Army', 'Indian Navy', 'Indian Air Force', 'Coast Guard'],
    roadmap: [
      {
        stageTitle: 'Complete 12th',
        educationLevel: 'Intermediate (12th)',
        entranceExams: [],
        requiredSkills: ['Physical Fitness', 'Leadership', 'Discipline'],
        alternatives: [],
        certifications: [],
        internshipSuggestions: ['NCC', 'Sports activities'],
        timeline: '2 years',
        description: 'Complete 12th. Focus on fitness and NCC.',
        order: 1
      },
      {
        stageTitle: 'Prepare Defence Exams',
        educationLevel: '12th Pass / Graduate',
        entranceExams: ['NDA', 'CDS', 'AFCAT', 'SSC'],
        requiredSkills: ['Physical Fitness & Discipline', 'General Knowledge', 'Mathematics'],
        alternatives: ['Technical Entry', 'University Entry'],
        certifications: ['NCC C Certificate'],
        internshipSuggestions: [],
        timeline: '6 months - 1 year',
        description: 'NDA after 12th, CDS after graduation.',
        order: 2
      },
      {
        stageTitle: 'Training & Commission',
        educationLevel: 'Professional/Postgraduate Degree',
        entranceExams: [],
        requiredSkills: ['Military Training', 'Weapon Handling', 'Strategy', 'Leadership'],
        alternatives: [],
        certifications: ['Military training certifications'],
        internshipSuggestions: [],
        timeline: '3-4 years',
        description: 'Training at NDA/IMA/Naval/Air Force Academy.',
        order: 3
      }
    ]
  },

  // 8. PSU Engineer
  {
    title: 'PSU Engineer',
    description: 'Engineering jobs in public sector units like BHEL, NTPC, ONGC.',
    stream: ['MPC'],
    duration: '4 years B.Tech',
    category: 'Engineering',
    requiredEducationLevel: '12th',
    averageSalary: '₹50,000 - ₹1,50,000/month',
    jobOpportunities: ['PSU Engineer', 'Project Engineer', 'Maintenance Engineer', 'Operations Manager'],
    topCompanies: ['BHEL', 'NTPC', 'ONGC', 'IOCL', 'GAIL', 'Coal India', 'Power Grid'],
    roadmap: [
      {
        stageTitle: 'Complete 12th Science (PCM)',
        educationLevel: 'Intermediate (12th)',
        entranceExams: [],
        requiredSkills: ['Mathematics', 'Physics', 'Chemistry'],
        alternatives: ['Diploma in Engineering'],
        certifications: [],
        internshipSuggestions: [],
        timeline: '2 years',
        description: 'Complete 12th with PCM.',
        order: 1
      },
      {
        stageTitle: 'Complete B.Tech',
        educationLevel: "Bachelor's Degree",
        entranceExams: ['JEE Main', 'JEE Advanced', 'State Exams'],
        requiredSkills: ['Engineering Knowledge & Problem Solving', 'Technical Skills'],
        alternatives: ['Diploma to B.Tech'],
        certifications: ['AutoCAD', 'MATLAB'],
        internshipSuggestions: ['PSU internships', 'Industrial training'],
        timeline: '4 years',
        description: 'B.Tech in core engineering branches.',
        order: 2
      },
      {
        stageTitle: 'Qualify GATE / PSU Exams',
        educationLevel: 'Graduate',
        entranceExams: ['GATE', 'PSU recruitment exams'],
        requiredSkills: ['Core Engineering Expertise', 'Technical Knowledge'],
        alternatives: ['Campus placements', 'Private sector', 'M.Tech'],
        certifications: ['Professional certifications'],
        internshipSuggestions: [],
        timeline: '6 months - 1 year',
        description: 'GATE for PSU recruitment.',
        order: 3
      }
    ]
  },

  // 9. IT & Technology Professional
  {
    title: 'IT & Technology Professional',
    description: 'Software developer, IT analyst, or technology specialist.',
    stream: ['MPC', 'Any'],
    duration: '3-4 years',
    category: 'Technology',
    requiredEducationLevel: '12th',
    averageSalary: '₹30,000 - ₹1,50,000/month',
    jobOpportunities: ['Software Developer', 'IT Analyst', 'System Admin', 'Database Admin', 'DevOps Engineer'],
    topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Google', 'Microsoft', 'Amazon', 'Accenture'],
    roadmap: [
      {
        stageTitle: 'Complete 12th',
        educationLevel: 'Intermediate (12th)',
        entranceExams: [],
        requiredSkills: ['Mathematics', 'Logical Reasoning', 'Computer Basics'],
        alternatives: [],
        certifications: ['Basic programming'],
        internshipSuggestions: ['Coding bootcamps'],
        timeline: '2 years',
        description: 'Complete 12th with Mathematics.',
        order: 1
      },
      {
        stageTitle: 'Complete B.Tech/BCA/B.Sc IT',
        educationLevel: "Bachelor's Degree",
        entranceExams: ['JEE Main', 'State exams', 'University entrance'],
        requiredSkills: ['Programming & IT Skills', 'Data Structures', 'Algorithms', 'Web Development'],
        alternatives: ['BCA', 'B.Sc CS', 'Diploma'],
        certifications: ['Java', 'Python', 'Web Development', 'Cloud'],
        internshipSuggestions: ['IT companies', 'Software development', 'Open source'],
        timeline: '3-4 years',
        description: 'Degree in CS/IT with practical skills.',
        order: 2
      },
      {
        stageTitle: 'Campus Placements / Aptitude Tests',
        educationLevel: 'Final Year / Graduate',
        entranceExams: ['Campus tests', 'Coding interviews'],
        requiredSkills: ['DSA', 'Problem Solving', 'Communication', 'Interview Skills'],
        alternatives: ['Off-campus', 'Freelancing', 'Startups'],
        certifications: ['Full Stack', 'AWS/Azure', 'Specialized stacks'],
        internshipSuggestions: ['Summer internships', 'Freelance projects'],
        timeline: '6 months - 1 year',
        description: 'Prepare for placements with DSA and projects.',
        order: 3
      }
    ]
  },

  // 10. Business & Finance Professional
  {
    title: 'Business & Finance Professional',
    description: 'Management, accounting, finance, consulting jobs.',
    stream: ['Commerce', 'Any'],
    duration: '3-5 years',
    category: 'Commerce',
    requiredEducationLevel: '12th',
    averageSalary: '₹40,000 - ₹2,00,000/month',
    jobOpportunities: ['Financial Analyst', 'Accountant', 'Consultant', 'Business Analyst', 'Investment Banker'],
    topCompanies: ['Deloitte', 'PwC', 'EY', 'KPMG', 'McKinsey', 'BCG', 'Goldman Sachs'],
    roadmap: [
      {
        stageTitle: 'Complete 12th',
        educationLevel: 'Intermediate (12th)',
        entranceExams: [],
        requiredSkills: ['Mathematics', 'Accountancy', 'Business Studies'],
        alternatives: [],
        certifications: [],
        internshipSuggestions: ['Business internships'],
        timeline: '2 years',
        description: 'Complete 12th preferably Commerce.',
        order: 1
      },
      {
        stageTitle: 'Complete BBA/B.Com/B.Sc Finance',
        educationLevel: "Bachelor's Degree",
        entranceExams: ['University entrance exams'],
        requiredSkills: ['Accounting', 'Finance', 'Business Management', 'Economics'],
        alternatives: ['B.Com', 'BBA', 'Economics'],
        certifications: ['Tally', 'Excel', 'Financial modeling'],
        internshipSuggestions: ['Finance companies', 'Consulting firms', 'Banks'],
        timeline: '3 years',
        description: 'Business or finance degree.',
        order: 2
      },
      {
        stageTitle: 'Prepare CAT/MAT/XAT for MBA',
        educationLevel: 'Graduate',
        entranceExams: ['CAT', 'MAT', 'XAT', 'GMAT'],
        requiredSkills: ['Management & Leadership', 'Analytical Skills', 'Communication'],
        alternatives: ['Job first then MBA', 'CA', 'CFA'],
        certifications: ['CFA', 'FRM', 'CPA'],
        internshipSuggestions: [],
        timeline: '6 months - 1 year',
        description: 'MBA entrance exams.',
        order: 3
      },
      {
        stageTitle: 'MBA & Career',
        educationLevel: 'Professional/Postgraduate Degree',
        entranceExams: [],
        requiredSkills: ['Strategic Thinking', 'Leadership', 'Business Acumen'],
        alternatives: ['Direct job', 'Entrepreneurship'],
        certifications: ['Industry certifications'],
        internshipSuggestions: [],
        timeline: '2 years + career',
        description: 'MBA and business career.',
        order: 4
      }
    ]
  },

  // 11. Core Engineering Professional
  {
    title: 'Core Engineering Professional',
    description: 'Mechanical, Civil, Electrical, and other core engineering roles.',
    stream: ['MPC'],
    duration: '4 years',
    category: 'Engineering',
    requiredEducationLevel: '12th',
    averageSalary: '₹35,000 - ₹1,50,000/month',
    jobOpportunities: ['Design Engineer', 'Production Engineer', 'Quality Engineer', 'Project Manager'],
    topCompanies: ['L&T', 'Tata Motors', 'Mahindra', 'Siemens', 'Bosch', 'ABB'],
    roadmap: [
      {
        stageTitle: 'Complete 12th Science (PCM)',
        educationLevel: 'Intermediate (12th)',
        entranceExams: [],
        requiredSkills: ['Mathematics', 'Physics', 'Chemistry'],
        alternatives: ['Diploma'],
        certifications: [],
        internshipSuggestions: [],
        timeline: '2 years',
        description: 'Complete 12th with PCM.',
        order: 1
      },
      {
        stageTitle: 'Complete B.Tech in Core Branch',
        educationLevel: "Bachelor's Degree",
        entranceExams: ['JEE Main', 'State exams'],
        requiredSkills: ['Core Engineering Expertise', 'Technical Skills', 'Problem Solving'],
        alternatives: ['Diploma to B.Tech'],
        certifications: ['CAD software', 'Industry tools'],
        internshipSuggestions: ['Manufacturing', 'Core companies'],
        timeline: '4 years',
        description: 'B.Tech in Mechanical/Civil/Electrical.',
        order: 2
      },
      {
        stageTitle: 'Qualify GATE / Career',
        educationLevel: 'Graduate',
        entranceExams: ['GATE', 'PSU exams'],
        requiredSkills: ['Technical Expertise', 'Project Management'],
        alternatives: ['Campus placement', 'M.Tech', 'MBA'],
        certifications: ['Six Sigma', 'PMP', 'Quality certifications'],
        internshipSuggestions: [],
        timeline: 'Career start',
        description: 'GATE for PSU or direct job.',
        order: 3
      }
    ]
  },

  // 12. Creative Career
  {
    title: 'Creative Career Professional',
    description: 'Graphic designer, filmmaker, content creator, fashion designer.',
    stream: ['Arts', 'Any'],
    duration: '3-4 years',
    category: 'Arts',
    requiredEducationLevel: '12th',
    averageSalary: 'Variable (₹20,000 - ₹1,00,000+/month)',
    jobOpportunities: ['Graphic Designer', 'Filmmaker', 'Content Creator', 'Fashion Designer', 'Animator'],
    topCompanies: ['Design Studios', 'Ad Agencies', 'Production Houses', 'Fashion Brands', 'Digital Agencies'],
    roadmap: [
      {
        stageTitle: 'Complete 12th',
        educationLevel: 'Intermediate (12th)',
        entranceExams: [],
        requiredSkills: ['Creativity', 'Artistic Skills', 'Visual Thinking'],
        alternatives: [],
        certifications: [],
        internshipSuggestions: ['Art workshops', 'Design projects'],
        timeline: '2 years',
        description: 'Complete 12th, preferably Arts.',
        order: 1
      },
      {
        stageTitle: 'Complete BFA/B.Des or Related Degree',
        educationLevel: "Bachelor's Degree",
        entranceExams: ['NIFT', 'NID', 'UCEED', 'CEED', 'University entrance'],
        requiredSkills: ['Creativity & Design Skills', 'Software Tools', 'Portfolio Development'],
        alternatives: ['Diploma in Design', 'Self-learning', 'Online courses'],
        certifications: ['Adobe Creative Suite', 'Design software', 'Animation tools'],
        internshipSuggestions: ['Design studios', 'Ad agencies', 'Production houses'],
        timeline: '3-4 years',
        description: 'Degree in Fine Arts, Design, or related field.',
        order: 2
      },
      {
        stageTitle: 'Portfolio & Creative Exams',
        educationLevel: 'Graduate',
        entranceExams: ['Portfolio submissions', 'Creative tests'],
        requiredSkills: ['Strong Portfolio', 'Industry Tools', 'Networking'],
        alternatives: ['Freelancing', 'Startup', 'Self-employment'],
        certifications: ['Specialized design courses', 'Industry certifications'],
        internshipSuggestions: ['Freelance projects', 'Agency work'],
        timeline: 'Portfolio building',
        description: 'Build strong portfolio and network.',
        order: 3
      }
    ]
  },

  // 13. Entrepreneur / Startup Founder
  {
    title: 'Entrepreneur / Startup Founder',
    description: 'Start your own business or startup in any domain.',
    stream: ['Any'],
    duration: 'Variable',
    category: 'Management',
    requiredEducationLevel: 'Graduate',
    averageSalary: 'Variable (depends on business success)',
    jobOpportunities: ['Startup Founder', 'Business Owner', 'Entrepreneur', 'Innovator'],
    topCompanies: ['Self-employed', 'Startup Ecosystem', 'Incubators', 'Accelerators'],
    roadmap: [
      {
        stageTitle: 'Complete Any Bachelor\'s Degree',
        educationLevel: "Bachelor's Degree",
        entranceExams: [],
        requiredSkills: ['Domain Knowledge', 'Business Basics', 'Networking'],
        alternatives: ['Start without degree (rare)', 'Online learning'],
        certifications: [],
        internshipSuggestions: ['Startup internships', 'Business exposure'],
        timeline: '3-4 years',
        description: 'Any degree to build foundation.',
        order: 1
      },
      {
        stageTitle: 'Join Incubators / Startup Competitions',
        educationLevel: 'Graduate',
        entranceExams: ['Startup competitions', 'Pitch events', 'Incubator applications'],
        requiredSkills: ['Entrepreneurial Mindset & Risk Planning', 'Business Planning', 'Pitching'],
        alternatives: ['Bootstrap', 'Angel investors', 'Venture capital'],
        certifications: ['Entrepreneurship courses', 'Business management'],
        internshipSuggestions: ['Work in startups', 'Business development'],
        timeline: 'Business planning phase',
        description: 'Develop business idea and seek funding/guidance.',
        order: 2
      },
      {
        stageTitle: 'Launch & Scale Business',
        educationLevel: 'Professional',
        entranceExams: [],
        requiredSkills: ['Leadership', 'Financial Management', 'Marketing', 'Operations', 'Team Building'],
        alternatives: ['Pivot business model', 'Acquire funding', 'Exit/acquisition'],
        certifications: ['Industry-specific certifications', 'Management courses'],
        internshipSuggestions: [],
        timeline: 'Ongoing',
        description: 'Launch startup, iterate, scale, and grow business.',
        order: 3
      }
    ]
  }
];

const seedAllCareers = async () => {
  await connectDB();
  
  // Clear existing careers
  await Career.deleteMany({});
  console.log('✅ Cleared existing career data');

  // Insert all comprehensive career data
  await Career.insertMany(allCareers);

  console.log('✅ All comprehensive career data created successfully!');
  console.log(`📊 Created ${allCareers.length} career paths with detailed roadmaps`);
  console.log('\nCareer Categories:');
  const categories = [...new Set(allCareers.map(c => c.category))];
  categories.forEach(cat => {
    const count = allCareers.filter(c => c.category === cat).length;
    console.log(`   - ${cat}: ${count} careers`);
  });
  
  process.exit(0);
};

seedAllCareers().catch(err => {
  console.error('❌ Seed error:', err);
  process.exit(1);
});
