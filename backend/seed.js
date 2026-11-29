require('dotenv').config();
const mongoose = require('mongoose');
const Job = require('./models/Job');

const jobs = [
  {title:'Frontend Developer',company:'TechNova Solutions',location:'Hyderabad',type:'Full-time',salary:'₹4–7 LPA',category:'Engineering',description:'Build accessible, responsive web applications and collaborate with product and design teams.',requirements:['HTML and CSS','JavaScript or TypeScript','Angular or React basics']},
  {title:'Junior Angular Developer',company:'WebSphere Labs',location:'Visakhapatnam',type:'Full-time',salary:'₹3–6 LPA',category:'Engineering',description:'Develop reusable Angular components and integrate REST APIs with support from senior engineers.',requirements:['Angular fundamentals','TypeScript','Git basics']},
  {title:'Python Developer Intern',company:'CodeCraft Technologies',location:'Remote',type:'Internship',salary:'₹12,000/month',category:'Engineering',description:'Help develop Python services, write tests and document application features.',requirements:['Python basics','Problem solving','SQL fundamentals']},
  {title:'UI/UX Design Intern',company:'Creative Minds',location:'Bengaluru',type:'Internship',salary:'₹15,000/month',category:'Design',description:'Support user research, wireframes and prototypes for web and mobile experiences.',requirements:['Figma','Design fundamentals','Portfolio or coursework']},
  {title:'Data Analyst',company:'Insight Analytics',location:'Hyderabad',type:'Full-time',salary:'₹4–8 LPA',category:'Data Science',description:'Use SQL and Python to prepare datasets, build reports and communicate useful insights.',requirements:['SQL','Excel','Python or Power BI']},
  {title:'Digital Marketing Associate',company:'GrowthHub',location:'Remote',type:'Full-time',salary:'₹3–5 LPA',category:'Marketing',description:'Assist with campaign planning, content, analytics and social media publishing.',requirements:['Communication','Content writing','Analytics basics']}
];

async function run() {
  if (!process.env.MONGODB_URI) throw new Error('Set MONGODB_URI in backend/.env first.');
  await mongoose.connect(process.env.MONGODB_URI, {
    tls: true,
    tlsAllowInvalidCertificates: true
  });
  const count = await Job.countDocuments();
  if (count === 0) {
    await Job.insertMany(jobs);
    console.log(`Inserted ${jobs.length} sample jobs.`);
  } else {
    console.log(`Database already contains ${count} jobs; seed skipped to avoid duplicates.`);
  }
  await mongoose.disconnect();
}
run().catch(err => { console.error(err.message); process.exit(1); });
