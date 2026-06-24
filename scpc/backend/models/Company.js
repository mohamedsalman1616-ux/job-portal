const mongoose = require('mongoose');

const CompanySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, index: true },
    slug: { type: String, required: true, unique: true },
    logoColor: { type: String, default: '#4F46E5' }, // used for generated monogram badge
    industry: { type: String, required: true },
    headquarters: { type: String, required: true },
    website: { type: String },
    foundedYear: { type: Number },
    companySize: { type: String }, // e.g. "501-1000 employees"
    rating: { type: Number, min: 0, max: 5, default: 4 },
    about: { type: String },
    hiringSince: { type: Number },
  },
  { timestamps: true }
);

CompanySchema.index({ name: 'text', industry: 'text' });

module.exports = mongoose.model('Company', CompanySchema);
