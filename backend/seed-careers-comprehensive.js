import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Career from './models/Career.js';

dotenv.config();

const connectDB = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB Connected');
};

// Comprehensive career data based on provided JSON structure
const careerData = [
  {
    title: 'Doctor (MBBS/MD)',
    description: 'Medical professional diagnosing and treating patients. Pursue MBBS followed by optional MD/MS specialization for advanced medical practice.',
    stream: ['BiPC'],
    duration: '5.5 years + 3 years specialization',
    category: 'Medical',
    requiredEducationLevel: '12th',
    averageSalary: '₹50,000 - ₹2,00,000/month',
    jobOpportunities: [
      'General Physician',
      'Specialist Doctor',
      'Surgeon',
      'Medical Officer',
      'Hospital Administrator',
      'Medical Researcher',
      'Public Health Officer'
    ],
    topCompanies: [
      'AIIMS', 'Apollo Hospitals', 'Fortis Healthcare', 'Max Healthcare',
      'Manipal Hospitals', 'Government Hospitals', 'WHO', 'Red Cross'
    ],
    roadmap: [
      {
        stageTitle: 'Complete 12th Science (PCB)',
        educationLevel: 'Intermediate (12th)',
        entranceExams: [],
        requiredSkills: ['Biology', 'Chemistry', 'Physics', 'Memory & Retention', 'Analytical Skills'],
        alternatives: [],
        certifications: [],
        internshipSuggestions: ['Hospital volunteering', 'Medical camps', 'First aid training'],
        timeline: '2 years',
        description: 'Complete 12th with Physics, Chemistry, and Biology (PCB). Maintain 85%+ marks for better NEET preparation.',
        order: 1
      },
      {
        stageTitle: 'Qualify NEET',
        educationLevel: '12th Pass',
        entranceExams: ['NEET UG'],
        requiredSkills: ['NCERT Mastery', 'Speed & Accuracy', 'Time Management', 'Problem Solving'],
        alternatives: ['BDS (Dental)', 'BAMS (Ayurveda)', 'BHMS (Homeopathy)', 'Veterinary Science', 'Pharmacy'],
        certifications: [],
        internshipSuggestions: [],
        timeline: '1-2 years preparation',
        description: 'National Eligibility cum Entrance Test for MBBS/BDS courses. Score 600+ for government medical colleges. NCERT is the primary resource.',
        order: 2
      },
      {
        stageTitle: 'Complete MBBS',
        educationLevel: "Bachelor's Degree",
        entranceExams: [],
        requiredSkills: ['Medical Knowledge', 'Patient Care', 'Clinical Skills', 'Communication', 'Empathy', 'Critical Thinking'],
        alternatives: [],
        certifications: ['BLS (Basic Life Support)', 'ACLS (Advanced Cardiac Life Support)', 'First Aid Certification'],
        internshipSuggestions: ['Hospital rotations', 'Rural health programs', 'Medical camps', 'Emergency department'],
        timeline: '5.5 years (4.5 years + 1 year internship)',
        description: 'Complete MBBS degree with theoretical knowledge and practical clinical training across various medical departments.',
        order: 3
      },
      {
        stageTitle: 'Optional: MD/MS Specialization',
        educationLevel: 'Professional/Postgraduate Degree',
        entranceExams: ['NEET PG'],
        requiredSkills: ['Specialized Medical Knowledge', 'Research Skills', 'Advanced Clinical Skills', 'Patient Management'],
        alternatives: ['General Practice', 'Medical Officer jobs', 'Hospital employment without specialization'],
        certifications: ['Specialty Board Certifications', 'Fellowship Programs', 'International Certifications'],
        internshipSuggestions: ['Specialty department rotations', 'Research projects', 'Teaching assistantships'],
        timeline: '3 years',
        description: 'Pursue specialization in fields like Internal Medicine, Surgery, Pediatrics, Cardiology, etc. through NEET PG exam.',
        order: 4
      }
    ]
  },
  {
    title: 'IAS Officer',
    description: 'Indian Administrative Service officer responsible for district administration and governance. One of the most prestigious civil service positions.',
    stream: ['Any'],
    duration: '4 years graduation + 1-2 years preparation',
    category: 'Government',
    requiredEducationLevel: 'Graduate',
    averageSalary: '₹56,000 - ₹2,50,000/month',
    jobOpportunities: [
      'District Collector',
      'Secretary to Government',
      'Joint Secretary',
      'Additional Secretary',
      'Cabinet Secretary',
      'Ambassador'
    ],
    topCompanies: [
      'Central Government', 'State Governments', 'Ministry of Home Affairs',
      'Ministry of Finance', 'Cabinet Secretariat', 'PMO'
    ],
    roadmap: [
      {
        stageTitle: "Complete Bachelor's Degree",
        educationLevel: "Bachelor's Degree",
        entranceExams: [],
        requiredSkills: ['General Knowledge', 'Current Affairs', 'Reading Habit', 'Communication', 'Analytical Thinking'],
        alternatives: [],
        certifications: [],
        internshipSuggestions: ['Government internships', 'NGO work', 'Social service', 'Policy research'],
        timeline: '3-4 years',
        description: 'Complete graduation in any discipline from a recognized university. Any stream works - Arts, Science, or Commerce.',
        order: 1
      },
      {
        stageTitle: 'Prepare UPSC Civil Services Exam',
        educationLevel: 'Graduate',
        entranceExams: ['UPSC Prelims', 'UPSC Mains', 'UPSC Interview'],
        requiredSkills: ['General Studies & Current Affairs', 'Answer Writing', 'Optional Subject Mastery', 'Interview Skills', 'Personality Development'],
        alternatives: ['State PSC', 'SSC CGL', 'Banking Exams', 'Railway Exams'],
        certifications: [],
        internshipSuggestions: ['Administrative internships', 'District office exposure', 'Policy think tanks'],
        timeline: '1-2 years preparation',
        description: 'All India competitive exam for civil services. Study NCERT 6-12, choose optional subject, practice answer writing, and stay updated with current affairs.',
        order: 2
      },
      {
        stageTitle: 'Training & Service',
        educationLevel: 'Advanced / Specialization',
        entranceExams: [],
        requiredSkills: ['Leadership', 'Public Administration', 'Policy Implementation', 'People Management', 'Decision Making'],
        alternatives: [],
        certifications: ['LBSNAA Training', 'Specialized administrative courses', 'Foreign training programs'],
        internshipSuggestions: [],
        timeline: '2 years training + lifelong service',
        description: 'Undergo training at Lal Bahadur Shastri National Academy of Administration and serve in various administrative capacities.',
        order: 3
      }
    ]
  },
  {
    title: 'IPS Officer',
    description: 'Indian Police Service officer responsible for law enforcement and police administration. Maintain law and order, prevent crime, and ensure public safety.',
    stream: ['Any'],
    duration: '4 years graduation + 1-2 years preparation',
    category: 'Government',
    requiredEducationLevel: 'Graduate',
    averageSalary: '₹56,000 - ₹2,50,000/month',
    jobOpportunities: [
      'Police Commissioner',
      'DIG (Deputy Inspector General)',
      'IG (Inspector General)',
      'DGP (Director General of Police)',
      'Intelligence Bureau',
      'CBI Officer'
    ],
    topCompanies: [
      'State Police Departments', 'Central Police Organizations', 'Intelligence Bureau',
      'CBI', 'RAW', 'Ministry of Home Affairs'
    ],
    roadmap: [
      {
        stageTitle: "Complete Bachelor's Degree",
        educationLevel: "Bachelor's Degree",
        entranceExams: [],
        requiredSkills: ['General Knowledge', 'Current Affairs', 'Physical Fitness', 'Leadership', 'Communication'],
        alternatives: [],
        certifications: [],
        internshipSuggestions: ['Police station visits', 'Law enforcement exposure', 'Social work'],
        timeline: '3-4 years',
        description: 'Complete graduation in any discipline. Focus on physical fitness and general awareness.',
        order: 1
      },
      {
        stageTitle: 'Prepare UPSC Civil Services Exam',
        educationLevel: 'Graduate',
        entranceExams: ['UPSC Prelims', 'UPSC Mains', 'UPSC Interview'],
        requiredSkills: ['Law & Public Policy', 'General Studies', 'Answer Writing', 'Interview Skills', 'Physical Fitness'],
        alternatives: ['State PSC', 'SSC CGL', 'CAPF', 'State Police Services'],
        certifications: [],
        internshipSuggestions: ['Law enforcement agencies', 'Security organizations'],
        timeline: '1-2 years preparation',
        description: 'Clear UPSC Civil Services Examination with IPS as service preference. Maintain physical fitness standards.',
        order: 2
      },
      {
        stageTitle: 'Training & Service',
        educationLevel: 'Advanced / Specialization',
        entranceExams: [],
        requiredSkills: ['Law Enforcement', 'Crisis Management', 'Investigation Skills', 'Leadership', 'Physical Fitness'],
        alternatives: [],
        certifications: ['SVPNPA Training', 'Specialized police training', 'International law enforcement courses'],
        internshipSuggestions: [],
        timeline: '2 years training + lifelong service',
        description: 'Training at Sardar Vallabhbhai Patel National Police Academy followed by field postings in police administration.',
        order: 3
      }
    ]
  },
  {
    title: 'Deputy Collector',
    description: 'State administrative officer responsible for district administration, revenue collection, law & order, and development activities at district level.',
    stream: ['Any'],
    duration: '4 years graduation + 1-2 years preparation',
    category: 'Government',
    requiredEducationLevel: 'Graduate',
    averageSalary: '₹56,000 - ₹2,00,000/month',
    jobOpportunities: [
      'Deputy Collector',
      'Tahsildar',
      'Revenue Officer',
      'District Development Officer',
      'Sub-Collector'
    ],
    topCompanies: [
      'State Revenue Departments', 'District Administration', 'State Government Offices'
    ],
    roadmap: [
      {
        stageTitle: "Complete Bachelor's Degree",
        educationLevel: "Bachelor's Degree",
        entranceExams: [],
        requiredSkills: ['General Knowledge', 'State Affairs', 'Administration Basics', 'Communication'],
        alternatives: [],
        certifications: [],
        internshipSuggestions: ['District office internships', 'Revenue department exposure', 'Local governance'],
        timeline: '3-4 years',
        description: 'Complete graduation in any discipline from a recognized university.',
        order: 1
      },
      {
        stageTitle: 'Prepare State PSC Exam',
        educationLevel: 'Graduate',
        entranceExams: ['State PSC Exam', 'UPSC Civil Services (alternative)'],
        requiredSkills: ['Administration & Revenue Knowledge', 'State History & Geography', 'Current Affairs', 'Answer Writing'],
        alternatives: ['UPSC Civil Services', 'SSC CGL', 'Banking Exams'],
        certifications: [],
        internshipSuggestions: ['State administrative offices', 'Revenue departments'],
        timeline: '1-2 years preparation',
        description: 'State-level public service exams for state administrative posts. Focus on state-specific syllabus and current affairs.',
        order: 2
      },
      {
        stageTitle: 'Training & Service',
        educationLevel: 'Professional',
        entranceExams: [],
        requiredSkills: ['Revenue Administration', 'Land Records', 'Public Dealing', 'Problem Solving'],
        alternatives: [],
        certifications: ['State administrative training', 'Revenue management courses'],
        internshipSuggestions: [],
        timeline: 'Training + service',
        description: 'Undergo state administrative training and serve in district revenue and administrative roles.',
        order: 3
      }
    ]
  },
  {
    title: 'Primary / Secondary Teacher',
    description: 'Teaching students from grades 1-12 in schools. Shape young minds and contribute to education sector.',
    stream: ['Any'],
    duration: '3-4 years B.Ed',
    category: 'Government',
    requiredEducationLevel: 'Graduate',
    averageSalary: '₹20,000 - ₹55,000/month',
    jobOpportunities: [
      'Primary Teacher',
      'Secondary Teacher',
      'Subject Teacher',
      'School Principal',
      'Education Officer',
      'Curriculum Developer'
    ],
    topCompanies: [
      'Government Schools', 'Private Schools', 'CBSE Schools', 'State Board Schools',
      'International Schools', 'Education Departments'
    ],
    roadmap: [
      {
        stageTitle: "Complete Bachelor's Degree",
        educationLevel: "Bachelor's Degree",
        entranceExams: [],
        requiredSkills: ['Subject Knowledge', 'Communication', 'Patience', 'Child Psychology'],
        alternatives: ['Integrated B.Ed programs'],
        certifications: [],
        internshipSuggestions: ['School volunteering', 'Tutoring', 'Educational NGOs'],
        timeline: '3 years',
        description: 'Complete graduation in relevant subject (Arts/Science/Commerce) or pursue integrated B.A. B.Ed / B.Sc. B.Ed.',
        order: 1
      },
      {
        stageTitle: 'Complete B.Ed or Integrated B.Ed',
        educationLevel: 'Professional/Postgraduate Degree',
        entranceExams: ['B.Ed Entrance Exams'],
        requiredSkills: ['Teaching & Communication', 'Pedagogy', 'Classroom Management', 'Educational Psychology'],
        alternatives: ['D.El.Ed for primary teaching'],
        certifications: ['Teaching methodology courses', 'Educational technology'],
        internshipSuggestions: ['Teaching practice in schools', 'Student teaching programs'],
        timeline: '2 years',
        description: 'Bachelor of Education degree for teaching qualification. Includes theoretical learning and practical teaching experience.',
        order: 2
      },
      {
        stageTitle: 'Qualify TET/CTET',
        educationLevel: 'Professional',
        entranceExams: ['TET (Teacher Eligibility Test)', 'CTET (Central TET)'],
        requiredSkills: ['Teaching Skills', 'Subject Mastery', 'Child Development', 'Pedagogy'],
        alternatives: ['State TET exams', 'Private school recruitment'],
        certifications: ['Subject-specific certifications', 'Educational technology'],
        internshipSuggestions: [],
        timeline: 'Exam preparation',
        description: 'Teacher eligibility exams for school teaching in government and aided schools. Required for permanent teaching positions.',
        order: 3
      }
    ]
  },
  {
    title: 'Bank PO/Clerk',
    description: 'Financial operations and customer service in banks. Handle banking transactions, customer queries, and financial services.',
    stream: ['Any'],
    duration: '3-4 years graduation',
    category: 'Commerce',
    requiredEducationLevel: 'Graduate',
    averageSalary: '₹25,000 - ₹50,000/month',
    jobOpportunities: [
      'Bank PO (Probationary Officer)',
      'Bank Clerk',
      'Branch Manager',
      'Credit Officer',
      'Loan Officer',
      'Banking Operations Manager'
    ],
    topCompanies: [
      'SBI', 'HDFC Bank', 'ICICI Bank', 'PNB', 'Bank of Baroda',
      'Axis Bank', 'Canara Bank', 'Union Bank'
    ],
    roadmap: [
      {
        stageTitle: "Complete Bachelor's Degree",
        educationLevel: "Bachelor's Degree",
        entranceExams: [],
        requiredSkills: ['Mathematics', 'General Awareness', 'Computer Knowledge', 'Communication'],
        alternatives: [],
        certifications: ['Computer courses', 'Accounting basics'],
        internshipSuggestions: ['Bank internships', 'Financial institutions', 'Accounting firms'],
        timeline: '3 years',
        description: 'Complete graduation in any discipline. Commerce or Economics background is advantageous but not mandatory.',
        order: 1
      },
      {
        stageTitle: 'Prepare IBPS / SSC Banking Exams',
        educationLevel: 'Graduate',
        entranceExams: ['IBPS PO', 'IBPS Clerk', 'SBI PO', 'SBI Clerk', 'SSC CGL'],
        requiredSkills: ['Financial & Analytical Skills', 'Quantitative Aptitude', 'Reasoning', 'English', 'Computer Knowledge'],
        alternatives: ['Private bank recruitment', 'RBI Grade B', 'NABARD'],
        certifications: ['Banking certifications', 'Financial management courses'],
        internshipSuggestions: [],
        timeline: '6 months - 1 year preparation',
        description: 'Institute of Banking Personnel Selection exams for bank jobs. Prepare for prelims and mains examinations.',
        order: 2
      },
      {
        stageTitle: 'Banking Career & Growth',
        educationLevel: 'Professional',
        entranceExams: [],
        requiredSkills: ['Banking Operations', 'Customer Service', 'Financial Products', 'Risk Management'],
        alternatives: ['MBA in Finance', 'Chartered Accountancy', 'Financial Analyst'],
        certifications: ['JAIIB', 'CAIIB', 'Certified Financial Planner'],
        internshipSuggestions: [],
        timeline: 'Career progression',
        description: 'Start as PO/Clerk and progress to managerial positions. Pursue professional banking certifications for growth.',
        order: 3
      }
    ]
  }
];

const seedCareers = async () => {
  await connectDB();
  
  // Clear existing careers
  await Career.deleteMany({});
  console.log('Cleared existing career data');

  // Insert comprehensive career data
  await Career.insertMany(careerData);

  console.log('✅ Comprehensive career seed data created successfully!');
  console.log(`Created ${careerData.length} career paths with detailed roadmaps`);
  
  process.exit(0);
};

seedCareers().catch(err => {
  console.error('Seed error:', err);
  process.exit(1);
});
