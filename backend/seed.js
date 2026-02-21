import mongoose from 'mongoose';
import dotenv from 'dotenv';
import CareerRoadmap from './models/CareerRoadmap.js';
import Exam from './models/Exam.js';
import GovernmentRoute from './models/GovernmentRoute.js';

dotenv.config();

const connectDB = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB Connected');
};

const seedData = async () => {
  await connectDB();
  
  await CareerRoadmap.deleteMany({});
  await Exam.deleteMany({});
  await GovernmentRoute.deleteMany({});

  const jeeMain = await Exam.create({
    name: 'JEE Main',
    type: 'Engineering Entrance',
    description: 'National level engineering entrance exam',
    eligibility: '12th with PCM',
    pattern: 'MCQ based - Physics, Chemistry, Mathematics',
    preparationTips: ['Focus on NCERT', 'Practice previous papers', 'Time management'],
    importantTopics: ['Calculus', 'Mechanics', 'Organic Chemistry'],
    resources: ['NCERT Books', 'JEE Main Previous Papers'],
    frequency: 'Twice a year'
  });

  const neet = await Exam.create({
    name: 'NEET',
    type: 'Medical Entrance',
    description: 'National Eligibility cum Entrance Test',
    eligibility: '12th with PCB',
    pattern: 'MCQ - Physics, Chemistry, Biology',
    preparationTips: ['NCERT is key', 'Practice MCQs daily'],
    importantTopics: ['Human Physiology', 'Genetics', 'Organic Chemistry'],
    resources: ['NCERT', 'NEET Previous Papers'],
    frequency: 'Once a year'
  });

  const softwareDevRoadmap = await CareerRoadmap.create({
    title: 'Software Developer',
    category: 'Technology',
    stream: 'MPC',
    description: 'Complete roadmap to become a software developer',
    workType: ['private', 'entrepreneurship'],
    requiredMarks: { min: 60, max: 100 },
    totalDuration: '4-5 years',
    steps: [
      {
        stepNumber: 1,
        title: 'Choose Stream After 10th',
        description: 'Select MPC (Maths, Physics, Chemistry) in Intermediate',
        duration: '2 years',
        details: [
          'Join MPC stream in 11th & 12th',
          'Focus on Mathematics and logical thinking',
          'Maintain good percentage (above 75%)'
        ],
        skills: ['Mathematics', 'Logical Reasoning', 'Problem Solving'],
        alternatives: ['Diploma in Computer Science (3 years)']
      },
      {
        stepNumber: 2,
        title: 'Clear Entrance Exam',
        description: 'Prepare and clear engineering entrance exams',
        duration: '1 year preparation',
        details: [
          'JEE Main for top NITs/IIITs',
          'State EAMCET for state colleges',
          'BITSAT for BITS Pilani',
          'Start preparation from 11th class'
        ],
        exams: [jeeMain._id],
        skills: ['Time Management', 'Speed & Accuracy'],
        alternatives: ['Direct admission in private colleges', 'Diploma to B.Tech lateral entry']
      },
      {
        stepNumber: 3,
        title: 'Complete B.Tech CSE/IT',
        description: 'Graduate with Computer Science or IT degree',
        duration: '4 years',
        details: [
          'Year 1: Programming basics (C, Python), Data Structures',
          'Year 2: OOP, DBMS, Operating Systems, Computer Networks',
          'Year 3: Web Development, DSA, Software Engineering',
          'Year 4: Major Project, Internship, Placement preparation'
        ],
        skills: ['Programming', 'Data Structures', 'Algorithms', 'Web Development'],
        alternatives: ['BCA + MCA', 'B.Sc Computer Science']
      },
      {
        stepNumber: 4,
        title: 'Skill Development Plan',
        description: 'Build practical skills alongside degree',
        duration: 'Throughout 4 years',
        details: [
          'Year 1: Master C/C++, Python basics',
          'Year 2: Learn Data Structures & Algorithms, solve 200+ problems',
          'Year 3: Full Stack Development (MERN/MEAN), build 3-5 projects',
          'Year 4: System Design, Advanced DSA, Competitive Programming'
        ],
        skills: ['DSA', 'Full Stack', 'Git', 'Problem Solving'],
        alternatives: []
      }
    ],
    backupOptions: [
      'Government Jobs: ISRO, DRDO scientist posts',
      'Higher Studies: M.Tech from IITs',
      'Startups & Entrepreneurship',
      'Freelancing on Upwork/Fiverr',
      'Teaching/Training roles'
    ]
  });

  const doctorRoadmap = await CareerRoadmap.create({
    title: 'Medical Doctor (MBBS)',
    category: 'Healthcare',
    stream: 'BiPC',
    description: 'Complete pathway to become a medical doctor',
    workType: ['private', 'government'],
    requiredMarks: { min: 85, max: 100 },
    totalDuration: '5.5 years + 3 years specialization',
    steps: [
      {
        stepNumber: 1,
        title: 'Choose BiPC Stream',
        description: 'Select Biology, Physics, Chemistry in Intermediate',
        duration: '2 years',
        details: [
          'Join BiPC in 11th & 12th',
          'Focus on Biology (Botany & Zoology)',
          'Maintain 90%+ for better chances'
        ],
        skills: ['Biology', 'Chemistry', 'Memory & Retention'],
        alternatives: []
      },
      {
        stepNumber: 2,
        title: 'Clear NEET Exam',
        description: 'Qualify NEET for MBBS admission',
        duration: '1-2 years preparation',
        details: [
          'NEET is mandatory for all medical colleges',
          'Score 600+ for government colleges',
          'NCERT is the bible for NEET',
          'Join coaching or self-study with discipline'
        ],
        exams: [neet._id],
        skills: ['Speed', 'Accuracy', 'NCERT Mastery'],
        alternatives: ['BDS (Dental)', 'BAMS (Ayurveda)', 'BHMS (Homeopathy)']
      },
      {
        stepNumber: 3,
        title: 'Complete MBBS',
        description: 'Graduate as a medical doctor',
        duration: '5.5 years (4.5 years + 1 year internship)',
        details: [
          'Year 1: Anatomy, Physiology, Biochemistry',
          'Year 2: Pathology, Microbiology, Pharmacology',
          'Year 3-4: Clinical subjects, patient interaction',
          'Final year: Internship in hospital'
        ],
        skills: ['Clinical Skills', 'Patient Care', 'Medical Knowledge'],
        alternatives: []
      },
      {
        stepNumber: 4,
        title: 'Specialization (Optional)',
        description: 'Pursue MD/MS for specialization',
        duration: '3 years',
        details: [
          'Clear NEET PG exam',
          'Choose specialty: Medicine, Surgery, Pediatrics, etc.',
          'Become specialist doctor'
        ],
        skills: ['Specialized Medical Knowledge'],
        alternatives: ['Start practice after MBBS', 'Join hospital as medical officer']
      }
    ],
    backupOptions: [
      'Government Medical Officer posts',
      'Private hospital jobs',
      'Own clinic/practice',
      'Medical research',
      'Teaching in medical colleges'
    ]
  });

  const civilServantRoute = await GovernmentRoute.create({
    careerTitle: 'IAS/IPS Officer',
    requiredDegree: 'Any Graduate',
    exams: [{
      name: 'UPSC Civil Services Exam',
      stages: ['Prelims (MCQ)', 'Mains (Descriptive)', 'Interview'],
      ageLimit: '21-32 years',
      attempts: '6 attempts for General category'
    }],
    preparationPlan: [
      { phase: 'Foundation', duration: '6 months', focus: ['NCERT 6-12', 'Basic current affairs'] },
      { phase: 'Advanced', duration: '12 months', focus: ['Optional subject', 'Answer writing', 'Current affairs'] },
      { phase: 'Revision', duration: '3 months', focus: ['Mock tests', 'Previous papers'] }
    ],
    strategy: [
      'Start after graduation',
      'Choose optional subject wisely',
      'Daily newspaper reading is must',
      'Join test series',
      'Attempt multiple times if needed'
    ]
  });

  const civilServantRoadmap = await CareerRoadmap.create({
    title: 'Civil Servant (IAS/IPS)',
    category: 'Government Service',
    stream: 'Any',
    description: 'Path to become IAS/IPS officer through UPSC',
    workType: ['government'],
    requiredMarks: { min: 50, max: 100 },
    totalDuration: '4 years graduation + 1-2 years preparation',
    governmentRoute: civilServantRoute._id,
    steps: [
      {
        stepNumber: 1,
        title: 'Complete Graduation',
        description: 'Any degree from recognized university',
        duration: '3-4 years',
        details: [
          'Any stream works (Arts, Science, Commerce)',
          'Maintain good academic record',
          'Start UPSC preparation from 2nd year itself'
        ],
        skills: ['General Knowledge', 'Reading Habit'],
        alternatives: []
      },
      {
        stepNumber: 2,
        title: 'UPSC Preparation',
        description: 'Dedicated preparation for Civil Services',
        duration: '1-2 years',
        details: [
          'Study NCERT 6-12 thoroughly',
          'Choose optional subject',
          'Daily current affairs',
          'Answer writing practice'
        ],
        skills: ['Writing Skills', 'Current Affairs', 'Analytical Thinking'],
        alternatives: ['State PSC exams', 'SSC CGL']
      }
    ],
    backupOptions: [
      'State PSC (State government jobs)',
      'SSC CGL (Central government jobs)',
      'Banking exams (IBPS PO)',
      'Railway exams (RRB)',
      'Teaching jobs (CTET, TET)'
    ]
  });

  const caRoadmap = await CareerRoadmap.create({
    title: 'Chartered Accountant (CA)',
    category: 'Finance',
    stream: 'Commerce',
    description: 'Become a Chartered Accountant',
    workType: ['private', 'entrepreneurship'],
    requiredMarks: { min: 50, max: 100 },
    totalDuration: '5 years',
    steps: [
      {
        stepNumber: 1,
        title: 'After 10th - Commerce Stream',
        description: 'Choose Commerce in Intermediate',
        duration: '2 years',
        details: [
          'Take Commerce with Maths (optional)',
          'Focus on Accountancy',
          'Can start CA Foundation after 10th or 12th'
        ],
        skills: ['Accounting', 'Mathematics', 'Business Studies'],
        alternatives: []
      },
      {
        stepNumber: 2,
        title: 'CA Foundation',
        description: 'Clear CA Foundation exam',
        duration: '4 months preparation',
        details: [
          'Register with ICAI',
          'Study Accounting, Law, Maths, Economics',
          'Pass all 4 papers'
        ],
        skills: ['Accounting Basics', 'Commercial Laws'],
        alternatives: ['B.Com + CA Intermediate direct entry']
      },
      {
        stepNumber: 3,
        title: 'CA Intermediate',
        description: 'Clear CA Inter exams',
        duration: '1-2 years',
        details: [
          'Study Advanced Accounting, Taxation, Auditing',
          'Pass both groups',
          'Start articleship after one group'
        ],
        skills: ['Taxation', 'Auditing', 'Financial Management'],
        alternatives: []
      },
      {
        stepNumber: 4,
        title: 'Articleship Training',
        description: 'Practical training under CA',
        duration: '3 years',
        details: [
          'Work under practicing CA',
          'Gain practical experience',
          'Prepare for CA Final simultaneously'
        ],
        skills: ['Practical Accounting', 'Client Handling', 'Professional Ethics'],
        alternatives: []
      },
      {
        stepNumber: 5,
        title: 'CA Final',
        description: 'Clear CA Final exams',
        duration: '1 year preparation',
        details: [
          'Advanced level papers',
          'Financial Reporting, Audit, Tax',
          'Become Chartered Accountant'
        ],
        skills: ['Advanced Accounting', 'Strategic Management'],
        alternatives: []
      }
    ],
    backupOptions: [
      'CMA (Cost Management Accountant)',
      'CS (Company Secretary)',
      'MBA in Finance',
      'Banking sector jobs',
      'Financial analyst roles'
    ]
  });

  const dataScientistRoadmap = await CareerRoadmap.create({
    title: 'Data Scientist',
    category: 'Technology',
    stream: 'MPC',
    description: 'Career path to become a Data Scientist',
    workType: ['private', 'entrepreneurship'],
    requiredMarks: { min: 70, max: 100 },
    totalDuration: '4-6 years',
    steps: [
      {
        stepNumber: 1,
        title: 'Choose MPC Stream',
        description: 'Select Maths, Physics, Chemistry',
        duration: '2 years',
        details: [
          'Strong mathematics foundation is crucial',
          'Focus on Statistics and Calculus',
          'Maintain good percentage'
        ],
        skills: ['Mathematics', 'Statistics', 'Analytical Thinking'],
        alternatives: []
      },
      {
        stepNumber: 2,
        title: 'Engineering/B.Sc Degree',
        description: 'Graduate in relevant field',
        duration: '4 years',
        details: [
          'B.Tech CSE/IT preferred',
          'B.Sc in Mathematics/Statistics also good',
          'Learn programming during degree'
        ],
        exams: [jeeMain._id],
        skills: ['Programming', 'Mathematics', 'Statistics'],
        alternatives: ['BCA', 'B.Sc Computer Science']
      },
      {
        stepNumber: 3,
        title: 'Learn Data Science Stack',
        description: 'Master data science tools and techniques',
        duration: '1-2 years',
        details: [
          'Python (NumPy, Pandas, Matplotlib)',
          'Machine Learning (Scikit-learn)',
          'SQL and databases',
          'Statistics and probability',
          'Data visualization (Tableau, Power BI)'
        ],
        skills: ['Python', 'Machine Learning', 'SQL', 'Statistics'],
        alternatives: []
      },
      {
        stepNumber: 4,
        title: 'Build Portfolio & Projects',
        description: 'Create real-world data science projects',
        duration: '6 months',
        details: [
          'Kaggle competitions',
          '5-7 end-to-end projects',
          'GitHub portfolio',
          'Blog about your learnings'
        ],
        skills: ['Project Management', 'Communication', 'Problem Solving'],
        alternatives: []
      },
      {
        stepNumber: 5,
        title: 'Certifications (Optional)',
        description: 'Get industry recognized certifications',
        duration: '3-6 months',
        details: [
          'Google Data Analytics',
          'IBM Data Science Professional',
          'AWS Machine Learning',
          'Microsoft Azure AI'
        ],
        skills: ['Cloud Platforms', 'ML Tools'],
        alternatives: ['M.Tech in Data Science', 'MS in Data Science abroad']
      },
      {
        stepNumber: 6,
        title: 'Internship & Job',
        description: 'Get practical experience',
        duration: '3-6 months internship',
        details: [
          'Apply for data analyst internships',
          'Work on real business problems',
          'Network with professionals',
          'Apply for full-time roles'
        ],
        skills: ['Business Understanding', 'Communication'],
        alternatives: []
      }
    ],
    backupOptions: [
      'Data Analyst roles',
      'Business Analyst',
      'ML Engineer',
      'Research positions',
      'Teaching/Training in Data Science'
    ]
  });

  console.log('✅ Seed data created successfully!');
  console.log(`Created ${await CareerRoadmap.countDocuments()} career roadmaps`);
  console.log(`Created ${await Exam.countDocuments()} exams`);
  console.log(`Created ${await GovernmentRoute.countDocuments()} government routes`);
  
  process.exit(0);
};

seedData().catch(err => {
  console.error('Seed error:', err);
  process.exit(1);
});
