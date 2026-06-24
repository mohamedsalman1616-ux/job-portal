const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, index: true },
    company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
    companyName: { type: String, required: true }, // denormalized for fast search/filter
    role: { type: String, required: true, index: true }, // e.g. "Software Engineer"
    category: {
      type: String,
      enum: ['Fresher', 'Walk-in', 'International', 'Experienced'],
      required: true,
      index: true,
    },
    employmentType: {
      type: String,
      enum: ['Full-time', 'Part-time', 'Internship', 'Contract'],
      required: true,
    },
    workMode: {
      type: String,
      enum: ['On-site', 'Remote', 'Hybrid'],
      required: true,
    },
    city: { type: String, required: true, index: true },
    country: { type: String, required: true, default: 'India' },
    isInternational: { type: Boolean, default: false },
    description: { type: String, required: true },
    responsibilities: { type: [String], default: [] },
    qualifications: { type: [String], default: [] },
    skills: { type: [String], default: [], index: true },
    experience: { type: String, default: 'Freshers welcome' }, // e.g. "0-1 years"
    salaryMin: { type: Number, required: true },
    salaryMax: { type: Number, required: true },
    salaryCurrency: { type: String, default: 'INR' },
    applicationDeadline: { type: Date, required: true },
    postedDate: { type: Date, default: Date.now },
    vacancies: { type: Number, default: 1 },
    applyLink: { type: String, default: '' },
    walkInDetails: { type: String, default: '' },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

JobSchema.index({ title: 'text', companyName: 'text', skills: 'text', role: 'text' });

module.exports = mongoose.model('Job', JobSchema);
