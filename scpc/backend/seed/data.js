// Static datasets used to generate realistic seed data

const INDIAN_CITIES = [
  'Bengaluru', 'Hyderabad', 'Chennai', 'Mumbai', 'Pune', 'Delhi', 'Gurugram',
  'Noida', 'Kolkata', 'Ahmedabad', 'Coimbatore', 'Kochi', 'Jaipur', 'Indore',
  'Chandigarh', 'Nagpur', 'Visakhapatnam', 'Trivandrum', 'Mysuru', 'Vadodara',
  'Lucknow', 'Bhopal', 'Surat', 'Madurai', 'Tiruchirappalli', 'Mangaluru',
  'Nashik', 'Patna', 'Bhubaneswar', 'Guwahati', 'Salem', 'Vellore',
];

const INTERNATIONAL_CITIES = [
  { city: 'Dubai', country: 'UAE' },
  { city: 'Singapore', country: 'Singapore' },
  { city: 'London', country: 'United Kingdom' },
  { city: 'Toronto', country: 'Canada' },
  { city: 'Berlin', country: 'Germany' },
  { city: 'San Francisco', country: 'USA' },
  { city: 'Sydney', country: 'Australia' },
  { city: 'Tokyo', country: 'Japan' },
  { city: 'Amsterdam', country: 'Netherlands' },
];

const INDUSTRIES = [
  'Information Technology', 'Banking & Finance', 'E-commerce', 'Healthcare & Pharma',
  'Manufacturing', 'Telecommunications', 'Consulting', 'EdTech', 'FinTech',
  'Automotive', 'Aerospace', 'Logistics & Supply Chain', 'Retail', 'Energy',
  'Media & Entertainment', 'Cybersecurity', 'Semiconductor', 'Biotechnology',
  'Real Estate', 'Hospitality',
];

const COMPANY_PREFIXES = [
  'Nova', 'Quantum', 'Stellar', 'Vertex', 'Pinnacle', 'Apex', 'Zenith', 'Orbit',
  'Lumina', 'Catalyst', 'Synergy', 'Infinity', 'Pioneer', 'Horizon', 'Nimbus',
  'Pulse', 'Vortex', 'Crest', 'Summit', 'Velocity', 'Cascade', 'Frontier',
  'Atlas', 'Beacon', 'Cipher', 'Drift', 'Echo', 'Forge', 'Glide', 'Helix',
  'Ignite', 'Junction', 'Keystone', 'Lattice', 'Mosaic', 'Nexus', 'Onyx',
  'Prism', 'Ridge', 'Sable', 'Tundra', 'Unity', 'Vista', 'Wave', 'Xenon',
  'Yield', 'Zephyr', 'Bright', 'Clear', 'Deep',
];

const COMPANY_SUFFIXES = [
  'Technologies', 'Systems', 'Solutions', 'Labs', 'Softworks', 'Dynamics',
  'Networks', 'Innovations', 'Industries', 'Global', 'Group', 'Digital',
  'Analytics', 'Robotics', 'Software', 'Enterprises', 'Works', 'Tech',
];

const ROLES = [
  'Software Engineer', 'Frontend Developer', 'Backend Developer', 'Full Stack Developer',
  'Data Analyst', 'Data Scientist', 'DevOps Engineer', 'QA Engineer', 'Test Automation Engineer',
  'Business Analyst', 'Product Manager', 'UI/UX Designer', 'Cloud Engineer', 'Cybersecurity Analyst',
  'Machine Learning Engineer', 'Mobile App Developer', 'Database Administrator', 'Network Engineer',
  'Technical Support Engineer', 'Systems Administrator', 'HR Executive', 'Sales Executive',
  'Marketing Associate', 'Financial Analyst', 'Operations Executive', 'Content Writer',
  'Graphic Designer', 'Customer Success Associate', 'Supply Chain Analyst', 'Mechanical Engineer',
  'Electrical Engineer', 'Civil Engineer', 'Embedded Systems Engineer', 'Site Reliability Engineer',
  'Research Associate', 'Recruitment Specialist', 'Digital Marketing Executive', 'Accounts Executive',
];

const SKILLS_BY_ROLE = {
  default: ['Communication', 'Teamwork', 'Problem Solving', 'MS Excel', 'Time Management'],
  'Software Engineer': ['Java', 'Python', 'C++', 'Data Structures', 'Algorithms', 'Git'],
  'Frontend Developer': ['React', 'JavaScript', 'HTML', 'CSS', 'TypeScript', 'Redux'],
  'Backend Developer': ['Node.js', 'Express', 'MongoDB', 'SQL', 'REST APIs', 'Java'],
  'Full Stack Developer': ['React', 'Node.js', 'MongoDB', 'JavaScript', 'Express', 'Git'],
  'Data Analyst': ['SQL', 'Excel', 'Power BI', 'Python', 'Tableau', 'Statistics'],
  'Data Scientist': ['Python', 'Machine Learning', 'Pandas', 'NumPy', 'TensorFlow', 'Statistics'],
  'DevOps Engineer': ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Jenkins', 'Linux'],
  'QA Engineer': ['Manual Testing', 'Selenium', 'Test Cases', 'JIRA', 'API Testing'],
  'Test Automation Engineer': ['Selenium', 'Java', 'TestNG', 'Cypress', 'API Testing'],
  'Business Analyst': ['Requirement Gathering', 'SQL', 'Excel', 'Stakeholder Management'],
  'Product Manager': ['Roadmapping', 'Agile', 'Stakeholder Management', 'Analytics'],
  'UI/UX Designer': ['Figma', 'Adobe XD', 'Wireframing', 'User Research', 'Prototyping'],
  'Cloud Engineer': ['AWS', 'Azure', 'GCP', 'Terraform', 'Linux'],
  'Cybersecurity Analyst': ['Network Security', 'SIEM', 'Penetration Testing', 'Risk Assessment'],
  'Machine Learning Engineer': ['Python', 'TensorFlow', 'PyTorch', 'Machine Learning', 'MLOps'],
  'Mobile App Developer': ['Flutter', 'React Native', 'Kotlin', 'Swift', 'Android', 'iOS'],
  'Database Administrator': ['SQL', 'MongoDB', 'Database Tuning', 'Backup & Recovery'],
  'Network Engineer': ['CCNA', 'Routing & Switching', 'Network Security', 'TCP/IP'],
  'Technical Support Engineer': ['Troubleshooting', 'Customer Service', 'Ticketing Tools'],
  'Systems Administrator': ['Linux', 'Windows Server', 'Active Directory', 'Networking'],
  'HR Executive': ['Recruitment', 'Onboarding', 'HRMS', 'Communication'],
  'Sales Executive': ['Lead Generation', 'CRM', 'Negotiation', 'Communication'],
  'Marketing Associate': ['SEO', 'Content Marketing', 'Social Media', 'Analytics'],
  'Financial Analyst': ['Financial Modeling', 'Excel', 'Valuation', 'Accounting'],
  'Operations Executive': ['Process Improvement', 'Excel', 'Vendor Management'],
  'Content Writer': ['Writing', 'SEO', 'Editing', 'Research'],
  'Graphic Designer': ['Photoshop', 'Illustrator', 'Branding', 'Typography'],
  'Customer Success Associate': ['Customer Service', 'CRM', 'Communication'],
  'Supply Chain Analyst': ['Logistics', 'Excel', 'SAP', 'Forecasting'],
  'Mechanical Engineer': ['AutoCAD', 'SolidWorks', 'GD&T', 'Manufacturing'],
  'Electrical Engineer': ['Circuit Design', 'PLC', 'AutoCAD Electrical', 'Power Systems'],
  'Civil Engineer': ['AutoCAD', 'Structural Design', 'Site Supervision', 'Estimation'],
  'Embedded Systems Engineer': ['C', 'Microcontrollers', 'RTOS', 'Embedded C'],
  'Site Reliability Engineer': ['Kubernetes', 'Monitoring', 'AWS', 'Incident Response'],
  'Research Associate': ['Research Methods', 'Data Analysis', 'Documentation'],
  'Recruitment Specialist': ['Sourcing', 'Interviewing', 'ATS Tools'],
  'Digital Marketing Executive': ['SEO', 'Google Ads', 'Social Media', 'Analytics'],
  'Accounts Executive': ['Tally', 'GST', 'Bookkeeping', 'Excel'],
};

const QUALIFICATIONS_POOL = [
  'B.E/B.Tech in any stream',
  'B.Sc Computer Science or related field',
  'MCA or M.Sc Computer Science',
  'BBA/MBA in relevant specialization',
  'B.Com/M.Com with good academic record',
  'Diploma in relevant engineering stream',
  'Minimum 60% aggregate in degree',
  'No active backlogs at the time of joining',
  'Strong academic record throughout education',
  'Excellent verbal and written communication skills',
];

const RESPONSIBILITY_POOL = [
  'Collaborate with cross-functional teams to deliver project milestones',
  'Write clean, maintainable, and well-documented code',
  'Participate in daily stand-ups and sprint planning sessions',
  'Troubleshoot and resolve technical issues in a timely manner',
  'Conduct testing and quality checks before deployment',
  'Prepare reports and present findings to stakeholders',
  'Assist senior team members with ongoing projects',
  'Stay updated with the latest industry trends and tools',
  'Document processes and maintain technical specifications',
  'Communicate effectively with clients and internal teams',
  'Support process improvement initiatives across the team',
  'Take ownership of assigned modules from design to delivery',
];

module.exports = {
  INDIAN_CITIES,
  INTERNATIONAL_CITIES,
  INDUSTRIES,
  COMPANY_PREFIXES,
  COMPANY_SUFFIXES,
  ROLES,
  SKILLS_BY_ROLE,
  QUALIFICATIONS_POOL,
  RESPONSIBILITY_POOL,
};
