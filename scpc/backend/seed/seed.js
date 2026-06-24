require('dotenv').config();
const mongoose = require('mongoose');
const Job = require('../models/Job');
const Company = require('../models/Company');
const {
  INDIAN_CITIES,
  INTERNATIONAL_CITIES,
  INDUSTRIES,
  COMPANY_PREFIXES,
  COMPANY_SUFFIXES,
  ROLES,
  SKILLS_BY_ROLE,
  QUALIFICATIONS_POOL,
  RESPONSIBILITY_POOL,
} = require('./data');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/salman_placement_cell';

const BRAND_COLORS = [
  '#4F46E5', '#0EA5E9', '#F59E0B', '#10B981', '#EF4444', '#8B5CF6',
  '#EC4899', '#14B8A6', '#F97316', '#6366F1', '#22C55E', '#0891B2',
];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickMultiple(arr, count) {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function slugify(str, suffix) {
  return `${str.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${suffix}`;
}

function buildCompanies(count) {
  const companies = [];
  const usedNames = new Set();

  while (companies.length < count) {
    const name = `${pick(COMPANY_PREFIXES)}${pick(COMPANY_SUFFIXES)}`;
    if (usedNames.has(name)) continue;
    usedNames.add(name);

    const industry = pick(INDUSTRIES);
    const isIntl = Math.random() < 0.15;
    const hq = isIntl ? pick(INTERNATIONAL_CITIES).city : pick(INDIAN_CITIES);
    const founded = randomInt(1989, 2021);

    companies.push({
      name,
      slug: slugify(name, companies.length),
      logoColor: pick(BRAND_COLORS),
      industry,
      headquarters: hq,
      website: `https://www.${name.toLowerCase()}.com`,
      foundedYear: founded,
      companySize: pick([
        '11-50 employees', '51-200 employees', '201-500 employees',
        '501-1000 employees', '1001-5000 employees', '5000+ employees',
      ]),
      rating: Math.round((Math.random() * 1.5 + 3.3) * 10) / 10,
      about: `${name} is a fast-growing organization in the ${industry} sector, headquartered in ${hq}. ` +
        `Known for a collaborative culture and strong learning opportunities, ${name} actively partners with ` +
        `Salman College Placement Cell to hire bright, motivated graduates every year.`,
      hiringSince: founded + randomInt(1, 5),
    });
  }
  return companies;
}

function buildJobDescription(role, companyName, category) {
  const intros = {
    Fresher: `${companyName} is looking for enthusiastic fresh graduates to join as ${role}. This is an excellent opportunity to kick-start your career with hands-on training and mentorship.`,
    'Walk-in': `${companyName} is conducting walk-in interviews for the ${role} position. Candidates meeting the eligibility criteria can attend directly with their resume and documents.`,
    International: `${companyName} is hiring a ${role} for its international office. This role offers global work exposure, relocation support, and a chance to work with multicultural teams.`,
    Experienced: `${companyName} is seeking an experienced ${role} to join their growing team. The ideal candidate will bring proven expertise and help mentor junior team members.`,
  };
  return intros[category] || intros.Fresher;
}

function buildJobs(companies, count) {
  const jobs = [];
  for (let i = 0; i < count; i++) {
    const companyDoc = pick(companies);
    const role = pick(ROLES);
    const category = pick(['Fresher', 'Walk-in', 'International', 'Experienced']);
    const isIntl = category === 'International';
    const location = isIntl ? pick(INTERNATIONAL_CITIES) : { city: pick(INDIAN_CITIES), country: 'India' };

    const skillsPool = SKILLS_BY_ROLE[role] || SKILLS_BY_ROLE.default;
    const skills = pickMultiple(skillsPool, Math.min(skillsPool.length, randomInt(3, 5)));

    const employmentType = category === 'Fresher'
      ? pick(['Full-time', 'Internship'])
      : pick(['Full-time', 'Contract', 'Part-time']);

    const workMode = pick(['On-site', 'Remote', 'Hybrid']);

    const salaryBase = category === 'Experienced' ? randomInt(8, 28) : randomInt(3, 9);
    const salaryMin = salaryBase * 100000;
    const salaryMax = (salaryBase + randomInt(1, 4)) * 100000;

    const deadline = new Date();
    deadline.setDate(deadline.getDate() + randomInt(5, 60));

    const postedDate = new Date();
    postedDate.setDate(postedDate.getDate() - randomInt(0, 30));

    jobs.push({
      title: `${role} - ${category === 'Fresher' ? 'Fresher Hiring' : category === 'Walk-in' ? 'Walk-in Drive' : category === 'International' ? 'International Hiring' : 'Experienced Hire'}`,
      company: companyDoc._id,
      companyName: companyDoc.name,
      role,
      category,
      employmentType,
      workMode,
      city: location.city,
      country: location.country,
      isInternational: isIntl,
      description: buildJobDescription(role, companyDoc.name, category),
      responsibilities: pickMultiple(RESPONSIBILITY_POOL, randomInt(4, 6)),
      qualifications: pickMultiple(QUALIFICATIONS_POOL, randomInt(3, 5)),
      skills,
      experience: category === 'Experienced' ? `${randomInt(2, 6)}-${randomInt(7, 10)} years` : 'Freshers welcome',
      salaryMin,
      salaryMax,
      salaryCurrency: isIntl ? 'USD' : 'INR',
      applicationDeadline: deadline,
      postedDate,
      vacancies: randomInt(1, 25),
      applyLink: `https://careers.${companyDoc.name.toLowerCase()}.com/apply`,
      walkInDetails: category === 'Walk-in'
        ? `Walk-in interview at ${companyDoc.name} ${location.city} office. Carry updated resume, 2 passport photos, and original ID proof.`
        : '',
      isFeatured: Math.random() < 0.12,
    });
  }
  return jobs;
}

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB for seeding');

    await Promise.all([Job.deleteMany({}), Company.deleteMany({})]);
    console.log('🧹 Cleared existing Jobs and Companies');

    const companyDocsRaw = buildCompanies(110);
    const companies = await Company.insertMany(companyDocsRaw);
    console.log(`🏢 Inserted ${companies.length} companies`);

    const jobDocsRaw = buildJobs(companies, 220);
    const jobs = await Job.insertMany(jobDocsRaw);
    console.log(`💼 Inserted ${jobs.length} jobs`);

    const totalCities = new Set([...INDIAN_CITIES, ...INTERNATIONAL_CITIES.map((c) => c.city)]).size;
    console.log(`🌍 Covering ${totalCities} cities (incl. international)`);

    console.log('🎉 Seeding complete!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
  }
}

seed();
