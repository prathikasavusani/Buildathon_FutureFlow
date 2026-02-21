import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Career from './models/Career.js';

dotenv.config();

const connectDB = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB Connected');
};

const seedCareers = async () => {
  await connectDB();
  
  // Clear existing careers
  await Career.deleteMany({});

  const careers = [
    {
      title: 'Software Developer',
      description: 'Design, develop, and maintain software applications using various programming languages and frameworks. Work on web applications, mobile apps, or enterprise software systems.',
      stream: ['MPC', 'Any'],
      duration: '4-5 years',
      category: 'Technology',
      requiredEducationLevel: '12th',
      averageSalary: '₹4-15 LPA',
      jobOpportunities: [
        'Full Stack Developer',
        'Frontend Developer', 
        'Backend Developer',
        'Mobile App Developer',
        'DevOps Engineer',
        'Software Architect'
      ],
      topCompanies: [
        'Google', 'Microsoft', 'Amazon', 'TCS', 'Infosys', 'Wipro', 'Accenture', 'IBM'
      ],
      roadmap: [
        {
          stageTitle: 'After 10th Class',
          educationLevel: '11th-12th',
          entranceExams: [],
          requiredSkills: ['Mathematics', 'Logical Reasoning', 'Problem Solving'],
          alternatives: ['Diploma in Computer Science (3 years)'],
          certifications: [],
          internshipSuggestions: [],
          timeline: '2 years',
          description: 'Choose MPC (Maths, Physics, Chemistry) stream for strong foundation in logical thinking and mathematics.',
          order: 1
        },
        {
          stageTitle: 'Engineering Entrance Preparation',
          educationLevel: '12th Pass',
          entranceExams: ['JEE Main', 'JEE Advanced', 'EAMCET', 'BITSAT', 'VITEEE'],
          requiredSkills: ['Mathematics', 'Physics', 'Chemistry', 'Time Management'],
          alternatives: ['Direct admission in private colleges', 'Diploma to B.Tech lateral entry'],
          certifications: [],
          internshipSuggestions: [],
          timeline: '1 year preparation',
          description: 'Prepare for engineering entrance exams to get admission in top colleges for Computer Science or IT.',
          order: 2
        },
        {
          stageTitle: 'B.Tech Computer Science/IT',
          educationLevel: 'Undergraduate',
          entranceExams: [],
          requiredSkills: ['Programming (C, Python, Java)', 'Data Structures', 'Algorithms', 'Database Management'],
          alternatives: ['BCA + MCA', 'B.Sc Computer Science'],
          certifications: ['Oracle Java Certification', 'Microsoft Azure Fundamentals', 'AWS Cloud Practitioner'],
          internshipSuggestions: ['Software development internships', 'Open source contributions', 'Hackathons'],
          timeline: '4 years',
          description: 'Complete engineering degree with focus on programming, data structures, web development, and software engineering principles.',
          order: 3
        },
        {
          stageTitle: 'Skill Development & Specialization',
          educationLevel: 'During/After Graduation',
          entranceExams: [],
          requiredSkills: ['Full Stack Development', 'System Design', 'Git/GitHub', 'Agile Methodology'],
          alternatives: ['Freelancing', 'Startup development'],
          certifications: ['Full Stack Developer Certification', 'React/Angular Certification', 'Node.js Certification'],
          internshipSuggestions: ['Tech companies internships', 'Startup internships', 'Remote internships'],
          timeline: '1-2 years',
          description: 'Build practical skills through projects, internships, and certifications. Create a strong portfolio on GitHub.',
          order: 4
        },
        {
          stageTitle: 'Career Growth & Advancement',
          educationLevel: 'Professional',
          entranceExams: [],
          requiredSkills: ['Leadership', 'Architecture Design', 'Team Management', 'Business Understanding'],
          alternatives: ['Entrepreneurship', 'Product Management', 'Technical Writing'],
          certifications: ['Solution Architect Certification', 'Project Management (PMP)', 'Scrum Master'],
          internshipSuggestions: [],
          timeline: '5+ years',
          description: 'Advance to senior roles like Tech Lead, Architect, or Engineering Manager. Consider specializations or entrepreneurship.',
          order: 5
        }
      ]
    },
    {
      title: 'Medical Doctor (MBBS)',
      description: 'Diagnose and treat patients, provide medical care, and work in hospitals, clinics, or private practice. Specialize in various medical fields.',
      stream: ['BiPC'],
      duration: '5.5 years + 3 years specialization',
      category: 'Medical',
      requiredEducationLevel: '12th',
      averageSalary: '₹6-25 LPA',
      jobOpportunities: [
        'General Physician',
        'Specialist Doctor',
        'Surgeon',
        'Medical Officer',
        'Hospital Administrator',
        'Medical Researcher'
      ],
      topCompanies: [
        'AIIMS', 'Apollo Hospitals', 'Fortis Healthcare', 'Max Healthcare', 'Manipal Hospitals', 'Government Hospitals'
      ],
      roadmap: [
        {
          stageTitle: 'After 10th Class',
          educationLevel: '11th-12th',
          entranceExams: [],
          requiredSkills: ['Biology', 'Chemistry', 'Physics', 'Memory & Retention'],
          alternatives: [],
          certifications: [],
          internshipSuggestions: [],
          timeline: '2 years',
          description: 'Choose BiPC (Biology, Physics, Chemistry) stream with focus on Biology subjects.',
          order: 1
        },
        {
          stageTitle: 'NEET Preparation & Exam',
          educationLevel: '12th Pass',
          entranceExams: ['NEET UG'],
          requiredSkills: ['NCERT Mastery', 'Speed & Accuracy', 'Time Management'],
          alternatives: ['BDS (Dental)', 'BAMS (Ayurveda)', 'BHMS (Homeopathy)', 'Veterinary Science'],
          certifications: [],
          internshipSuggestions: [],
          timeline: '1-2 years preparation',
          description: 'Qualify NEET exam with high score (600+) for admission to government medical colleges.',
          order: 2
        },
        {
          stageTitle: 'MBBS Degree',
          educationLevel: 'Undergraduate Medical',
          entranceExams: [],
          requiredSkills: ['Clinical Skills', 'Patient Care', 'Medical Knowledge', 'Communication'],
          alternatives: [],
          certifications: ['BLS Certification', 'ACLS Certification'],
          internshipSuggestions: ['Hospital rotations', 'Rural health programs', 'Medical camps'],
          timeline: '5.5 years (4.5 years + 1 year internship)',
          description: 'Complete medical degree with theoretical knowledge and practical clinical training.',
          order: 3
        },
        {
          stageTitle: 'Specialization (MD/MS)',
          educationLevel: 'Postgraduate Medical',
          entranceExams: ['NEET PG'],
          requiredSkills: ['Specialized Medical Knowledge', 'Research Skills', 'Advanced Clinical Skills'],
          alternatives: ['General Practice', 'Medical Officer jobs', 'Hospital employment'],
          certifications: ['Specialty Board Certifications', 'Fellowship Programs'],
          internshipSuggestions: ['Specialty department rotations', 'Research projects'],
          timeline: '3 years',
          description: 'Pursue specialization in fields like Internal Medicine, Surgery, Pediatrics, etc.',
          order: 4
        },
        {
          stageTitle: 'Professional Practice',
          educationLevel: 'Professional',
          entranceExams: [],
          requiredSkills: ['Business Management', 'Patient Relations', 'Continuous Learning'],
          alternatives: ['Medical Research', 'Teaching', 'Healthcare Administration'],
          certifications: ['Super-specialty Fellowships', 'International Certifications'],
          internshipSuggestions: [],
          timeline: 'Lifelong',
          description: 'Establish private practice, work in hospitals, or pursue super-specialization and research.',
          order: 5
        }
      ]
    },
    {
      title: 'Data Scientist',
      description: 'Analyze complex data to help organizations make informed decisions. Use statistical methods, machine learning, and programming to extract insights from data.',
      stream: ['MPC', 'Any'],
      duration: '4-6 years',
      category: 'Technology',
      requiredEducationLevel: '12th',
      averageSalary: '₹6-20 LPA',
      jobOpportunities: [
        'Data Scientist',
        'Data Analyst',
        'Machine Learning Engineer',
        'Business Intelligence Analyst',
        'Research Scientist',
        'AI Engineer'
      ],
      topCompanies: [
        'Google', 'Amazon', 'Microsoft', 'Netflix', 'Uber', 'Flipkart', 'Zomato', 'Paytm'
      ],
      roadmap: [
        {
          stageTitle: 'After 10th Class',
          educationLevel: '11th-12th',
          entranceExams: [],
          requiredSkills: ['Mathematics', 'Statistics', 'Analytical Thinking', 'Computer Science'],
          alternatives: [],
          certifications: [],
          internshipSuggestions: [],
          timeline: '2 years',
          description: 'Choose MPC stream with strong focus on Mathematics and Statistics.',
          order: 1
        },
        {
          stageTitle: 'Engineering/Bachelor\'s Degree',
          educationLevel: 'Undergraduate',
          entranceExams: ['JEE Main', 'JEE Advanced', 'State Engineering Exams'],
          requiredSkills: ['Programming (Python/R)', 'Mathematics', 'Statistics', 'Computer Science Fundamentals'],
          alternatives: ['B.Sc Mathematics', 'B.Sc Statistics', 'BCA', 'B.Com with Analytics'],
          certifications: ['Python Programming', 'SQL Fundamentals'],
          internshipSuggestions: ['Data analysis projects', 'Research internships', 'Analytics companies'],
          timeline: '4 years',
          description: 'Complete degree in Computer Science, Mathematics, Statistics, or related field.',
          order: 2
        },
        {
          stageTitle: 'Data Science Skills Development',
          educationLevel: 'During/After Graduation',
          entranceExams: [],
          requiredSkills: ['Python/R', 'SQL', 'Machine Learning', 'Data Visualization', 'Statistics'],
          alternatives: ['Self-learning through online courses', 'Bootcamps'],
          certifications: ['Google Data Analytics', 'IBM Data Science', 'Microsoft Azure AI', 'Coursera ML Course'],
          internshipSuggestions: ['Data science internships', 'Kaggle competitions', 'Open source contributions'],
          timeline: '1-2 years',
          description: 'Master data science tools: Python, SQL, Machine Learning, and data visualization tools.',
          order: 3
        },
        {
          stageTitle: 'Portfolio & Practical Experience',
          educationLevel: 'Professional Development',
          entranceExams: [],
          requiredSkills: ['Project Management', 'Business Understanding', 'Communication', 'Domain Expertise'],
          alternatives: ['Freelance data projects', 'Consulting'],
          certifications: ['AWS Machine Learning', 'Tableau Certification', 'Power BI Certification'],
          internshipSuggestions: ['Industry internships', 'Research projects', 'Startup analytics roles'],
          timeline: '6 months - 1 year',
          description: 'Build strong portfolio with real-world projects and gain practical experience.',
          order: 4
        },
        {
          stageTitle: 'Career Advancement',
          educationLevel: 'Professional',
          entranceExams: [],
          requiredSkills: ['Leadership', 'Strategic Thinking', 'Advanced Analytics', 'Team Management'],
          alternatives: ['Data Science Consulting', 'Product Management', 'Research Scientist'],
          certifications: ['Advanced ML Certifications', 'Cloud Architecture', 'Big Data Technologies'],
          internshipSuggestions: [],
          timeline: '3+ years',
          description: 'Advance to senior roles like Senior Data Scientist, ML Lead, or Chief Data Officer.',
          order: 5
        }
      ]
    },
    {
      title: 'Chartered Accountant (CA)',
      description: 'Provide financial advice, audit accounts, and ensure compliance with financial regulations. Work in accounting firms, corporations, or start own practice.',
      stream: ['Commerce', 'Any'],
      duration: '5-6 years',
      category: 'Commerce',
      requiredEducationLevel: '10th',
      averageSalary: '₹5-18 LPA',
      jobOpportunities: [
        'Chartered Accountant',
        'Financial Analyst',
        'Tax Consultant',
        'Audit Manager',
        'CFO',
        'Financial Advisor'
      ],
      topCompanies: [
        'Big 4 (Deloitte, PwC, EY, KPMG)', 'Banks', 'MNCs', 'Government', 'Own Practice'
      ],
      roadmap: [
        {
          stageTitle: 'After 10th Class',
          educationLevel: '11th-12th',
          entranceExams: [],
          requiredSkills: ['Accounting', 'Mathematics', 'Business Studies', 'Economics'],
          alternatives: [],
          certifications: [],
          internshipSuggestions: [],
          timeline: '2 years',
          description: 'Choose Commerce stream with Accountancy. Can register for CA Foundation after 10th.',
          order: 1
        },
        {
          stageTitle: 'CA Foundation',
          educationLevel: 'After 10th/12th',
          entranceExams: ['CA Foundation Exam'],
          requiredSkills: ['Accounting Principles', 'Business Laws', 'Mathematics', 'Economics'],
          alternatives: ['B.Com degree for direct CA Intermediate entry'],
          certifications: [],
          internshipSuggestions: [],
          timeline: '4-6 months preparation',
          description: 'Clear CA Foundation exam to enter CA Intermediate level.',
          order: 2
        },
        {
          stageTitle: 'CA Intermediate',
          educationLevel: 'Foundation Pass',
          entranceExams: ['CA Intermediate Exam (Group 1 & 2)'],
          requiredSkills: ['Advanced Accounting', 'Taxation', 'Auditing', 'Financial Management'],
          alternatives: [],
          certifications: [],
          internshipSuggestions: ['Articleship after clearing one group'],
          timeline: '1-2 years',
          description: 'Clear both groups of CA Intermediate to become eligible for Articleship.',
          order: 3
        },
        {
          stageTitle: 'Articleship Training',
          educationLevel: 'CA Intermediate Pass',
          entranceExams: [],
          requiredSkills: ['Practical Accounting', 'Audit Procedures', 'Client Handling', 'Professional Ethics'],
          alternatives: [],
          certifications: ['GMCS (General Management and Communication Skills)', 'Advanced ITT'],
          internshipSuggestions: ['Work under practicing CA', 'Exposure to different industries'],
          timeline: '3 years',
          description: 'Mandatory practical training under a practicing Chartered Accountant.',
          order: 4
        },
        {
          stageTitle: 'CA Final',
          educationLevel: 'Articleship Completion',
          entranceExams: ['CA Final Exam (Group 1 & 2)'],
          requiredSkills: ['Advanced Financial Reporting', 'Strategic Management', 'Advanced Auditing'],
          alternatives: [],
          certifications: [],
          internshipSuggestions: [],
          timeline: '1-2 years preparation',
          description: 'Clear CA Final exam to become a qualified Chartered Accountant.',
          order: 5
        },
        {
          stageTitle: 'Professional Practice',
          educationLevel: 'CA Qualified',
          entranceExams: [],
          requiredSkills: ['Business Development', 'Client Relations', 'Continuous Learning', 'Leadership'],
          alternatives: ['Corporate jobs', 'Government positions', 'Teaching'],
          certifications: ['CPA (USA)', 'ACCA', 'CFA', 'FRM'],
          internshipSuggestions: [],
          timeline: 'Lifelong',
          description: 'Start own practice, join corporate sector, or pursue additional qualifications.',
          order: 6
        }
      ]
    },
    {
      title: 'Civil Services (IAS/IPS)',
      description: 'Serve the nation as an administrative officer, implementing government policies and maintaining law and order. Work in various government departments.',
      stream: ['Any'],
      duration: '4 years graduation + 1-2 years preparation',
      category: 'Government',
      requiredEducationLevel: 'Graduate',
      averageSalary: '₹8-15 LPA + Benefits',
      jobOpportunities: [
        'IAS Officer',
        'IPS Officer',
        'IFS Officer',
        'District Collector',
        'Police Commissioner',
        'Secretary to Government'
      ],
      topCompanies: [
        'Central Government', 'State Governments', 'Public Sector Units', 'Diplomatic Services'
      ],
      roadmap: [
        {
          stageTitle: 'After 10th Class',
          educationLevel: '11th-12th',
          entranceExams: [],
          requiredSkills: ['General Knowledge', 'Current Affairs', 'Reading Habit', 'Communication'],
          alternatives: [],
          certifications: [],
          internshipSuggestions: [],
          timeline: '2 years',
          description: 'Any stream works. Focus on building general knowledge and reading habits.',
          order: 1
        },
        {
          stageTitle: 'Graduation',
          educationLevel: 'Undergraduate',
          entranceExams: [],
          requiredSkills: ['Subject Knowledge', 'Research Skills', 'Writing Skills', 'Critical Thinking'],
          alternatives: [],
          certifications: [],
          internshipSuggestions: ['Government internships', 'NGO work', 'Social service'],
          timeline: '3-4 years',
          description: 'Complete graduation in any discipline from a recognized university.',
          order: 2
        },
        {
          stageTitle: 'UPSC Preparation Foundation',
          educationLevel: 'During/After Graduation',
          entranceExams: [],
          requiredSkills: ['NCERT Knowledge', 'Current Affairs', 'Optional Subject', 'Answer Writing'],
          alternatives: ['State PSC preparation', 'Other competitive exams'],
          certifications: [],
          internshipSuggestions: ['Administrative internships', 'Policy research'],
          timeline: '1-2 years',
          description: 'Build strong foundation with NCERT books, choose optional subject, and start answer writing practice.',
          order: 3
        },
        {
          stageTitle: 'UPSC Civil Services Exam',
          educationLevel: 'Graduate',
          entranceExams: ['UPSC Prelims', 'UPSC Mains', 'UPSC Interview'],
          requiredSkills: ['Comprehensive Knowledge', 'Answer Writing', 'Interview Skills', 'Personality Development'],
          alternatives: ['State PSC', 'SSC CGL', 'Banking Exams', 'Railway Exams'],
          certifications: [],
          internshipSuggestions: [],
          timeline: '1 year exam cycle',
          description: 'Clear all three stages of UPSC Civil Services Examination.',
          order: 4
        },
        {
          stageTitle: 'Training & Service',
          educationLevel: 'UPSC Qualified',
          entranceExams: [],
          requiredSkills: ['Leadership', 'Public Administration', 'Policy Implementation', 'People Management'],
          alternatives: [],
          certifications: ['Specialized training programs', 'Foreign training'],
          internshipSuggestions: [],
          timeline: '2 years training + lifelong service',
          description: 'Undergo training at LBSNAA/Sardar Vallabhbhai Patel National Police Academy and serve the nation.',
          order: 5
        }
      ]
    },
    {
      title: 'Mechanical Engineer',
      description: 'Design, develop, and manufacture mechanical systems and machines. Work in automotive, aerospace, manufacturing, or energy sectors.',
      stream: ['MPC'],
      duration: '4 years',
      category: 'Engineering',
      requiredEducationLevel: '12th',
      averageSalary: '₹3-12 LPA',
      jobOpportunities: [
        'Design Engineer',
        'Production Engineer',
        'Quality Engineer',
        'Project Manager',
        'R&D Engineer',
        'Consultant'
      ],
      topCompanies: [
        'Tata Motors', 'Mahindra', 'Bajaj Auto', 'L&T', 'BHEL', 'Siemens', 'Bosch', 'Maruti Suzuki'
      ],
      roadmap: [
        {
          stageTitle: 'After 10th Class',
          educationLevel: '11th-12th',
          entranceExams: [],
          requiredSkills: ['Mathematics', 'Physics', 'Chemistry', 'Technical Drawing'],
          alternatives: ['Diploma in Mechanical Engineering'],
          certifications: [],
          internshipSuggestions: [],
          timeline: '2 years',
          description: 'Choose MPC stream with focus on Mathematics and Physics.',
          order: 1
        },
        {
          stageTitle: 'Engineering Entrance & Admission',
          educationLevel: '12th Pass',
          entranceExams: ['JEE Main', 'JEE Advanced', 'State Engineering Exams'],
          requiredSkills: ['Problem Solving', 'Mathematical Aptitude', 'Physics Concepts'],
          alternatives: ['Diploma to B.Tech lateral entry', 'Private college admission'],
          certifications: [],
          internshipSuggestions: [],
          timeline: '1 year preparation',
          description: 'Clear engineering entrance exams for admission to Mechanical Engineering.',
          order: 2
        },
        {
          stageTitle: 'B.Tech Mechanical Engineering',
          educationLevel: 'Undergraduate',
          entranceExams: [],
          requiredSkills: ['CAD Software', 'Manufacturing Processes', 'Thermodynamics', 'Machine Design'],
          alternatives: [],
          certifications: ['AutoCAD', 'SolidWorks', 'CATIA', 'ANSYS'],
          internshipSuggestions: ['Manufacturing companies', 'Automotive industry', 'Research labs'],
          timeline: '4 years',
          description: 'Complete engineering degree with focus on mechanical systems, design, and manufacturing.',
          order: 3
        },
        {
          stageTitle: 'Specialization & Skills',
          educationLevel: 'During/After Graduation',
          entranceExams: [],
          requiredSkills: ['Industry-specific Knowledge', 'Project Management', 'Quality Control', 'Innovation'],
          alternatives: ['M.Tech', 'MBA', 'Entrepreneurship'],
          certifications: ['Six Sigma', 'PMP', 'Lean Manufacturing', 'Industry 4.0'],
          internshipSuggestions: ['Core companies', 'Startups', 'Government organizations'],
          timeline: '1-2 years',
          description: 'Develop specialization in areas like automotive, aerospace, or manufacturing.',
          order: 4
        },
        {
          stageTitle: 'Career Growth',
          educationLevel: 'Professional',
          entranceExams: [],
          requiredSkills: ['Leadership', 'Business Acumen', 'Strategic Planning', 'Team Management'],
          alternatives: ['Consulting', 'Teaching', 'Research'],
          certifications: ['Professional Engineer (PE)', 'Advanced Management Programs'],
          internshipSuggestions: [],
          timeline: '5+ years',
          description: 'Advance to senior positions like Chief Engineer, Plant Manager, or start own consulting firm.',
          order: 5
        }
      ]
    }
  ];

  await Career.insertMany(careers);

  console.log('✅ Career seed data created successfully!');
  console.log(`Created ${careers.length} career paths`);
  
  process.exit(0);
};

seedCareers().catch(err => {
  console.error('Seed error:', err);
  process.exit(1);
});