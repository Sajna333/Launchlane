// backend/seed.js
// Run with: node seed.js
// This populates your LaunchLane database with realistic dummy employers, jobs,
// a sample student, and a couple of applications — so the site isn't blank.

require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");
const Job = require("./models/Job");
const Application = require("./models/Application");

const employers = [
  {
    name: "Rahul Menon",
    email: "hr@brightwave-tech.com",
    password: "Employer@123",
    role: "employer",
    companyName: "Brightwave Technologies",
    companyWebsite: "https://brightwave-tech.example.com",
  },
  {
    name: "Ayesha Khan",
    email: "careers@nimbuscloud.com",
    password: "Employer@123",
    role: "employer",
    companyName: "NimbusCloud Solutions",
    companyWebsite: "https://nimbuscloud.example.com",
  },
  {
    name: "Vishal Nair",
    email: "jobs@pixelforge.studio",
    password: "Employer@123",
    role: "employer",
    companyName: "PixelForge Studio",
    companyWebsite: "https://pixelforge.example.com",
  },
  {
    name: "Sneha Pillai",
    email: "hiring@datastreamlabs.com",
    password: "Employer@123",
    role: "employer",
    companyName: "DataStream Labs",
    companyWebsite: "https://datastreamlabs.example.com",
  },
  {
    name: "Arjun Varma",
    email: "talent@fintrust.io",
    password: "Employer@123",
    role: "employer",
    companyName: "FinTrust Innovations",
    companyWebsite: "https://fintrust.example.com",
  },
];

const sampleStudent = {
  name: "Demo Student",
  email: "student.demo@launchlane.com",
  password: "Student@123",
  role: "student",
  skills: ["React", "Node.js", "MongoDB", "JavaScript"],
  resumeUrl: "",
};

// Job templates — company will be assigned from the employers above
const jobTemplates = [
  {
    title: "MERN Stack Developer",
    description:
      "We're looking for a MERN Stack Developer to build and maintain scalable web applications. You'll work closely with our product team to design REST APIs, implement responsive UIs, and manage MongoDB schemas for high-traffic features.",
    location: "Bengaluru, Karnataka",
    type: "Full-Time",
    workMode: "Hybrid",
    skillsRequired: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    salaryMin: 400000,
    salaryMax: 700000,
  },
  {
    title: "Frontend Developer Intern",
    description:
      "Join our frontend team as an intern to build responsive, accessible interfaces using React. You'll collaborate with designers and senior engineers, ship real features, and get mentorship throughout the internship.",
    location: "Remote",
    type: "Internship",
    workMode: "Remote",
    skillsRequired: ["React", "HTML", "CSS", "JavaScript"],
    salaryMin: 10000,
    salaryMax: 20000,
  },
  {
    title: "Backend Engineer (Node.js)",
    description:
      "Design and maintain backend services powering our core platform. Strong understanding of REST API design, authentication, and database optimization required. Experience with Express and MongoDB preferred.",
    location: "Kochi, Kerala",
    type: "Full-Time",
    workMode: "On-site",
    skillsRequired: ["Node.js", "Express", "MongoDB", "REST API"],
    salaryMin: 500000,
    salaryMax: 800000,
  },
  {
    title: "UI/UX Designer",
    description:
      "We need a creative UI/UX designer to craft intuitive user experiences for our web and mobile products. You'll conduct user research, build wireframes and prototypes, and collaborate with developers on implementation.",
    location: "Mumbai, Maharashtra",
    type: "Full-Time",
    workMode: "Hybrid",
    skillsRequired: ["Figma", "UI Design", "Prototyping", "User Research"],
    salaryMin: 350000,
    salaryMax: 600000,
  },
  {
    title: "Data Analyst Intern",
    description:
      "Support our analytics team by cleaning datasets, building dashboards, and generating insights from product usage data. Great opportunity to learn SQL, Excel, and data visualization tools in a real business context.",
    location: "Remote",
    type: "Internship",
    workMode: "Remote",
    skillsRequired: ["Excel", "SQL", "Data Visualization"],
    salaryMin: 8000,
    salaryMax: 15000,
  },
  {
    title: "React Native Developer",
    description:
      "Build and ship cross-platform mobile features using React Native. You'll work on performance optimization, native module integration, and collaborate closely with our backend team on API contracts.",
    location: "Hyderabad, Telangana",
    type: "Full-Time",
    workMode: "On-site",
    skillsRequired: ["React Native", "JavaScript", "REST API", "Redux"],
    salaryMin: 450000,
    salaryMax: 750000,
  },
  {
    title: "Digital Marketing Executive",
    description:
      "Plan and execute digital marketing campaigns across social media, email, and paid ads. You'll track performance metrics, optimize campaigns, and collaborate with content creators on messaging strategy.",
    location: "Kollam, Kerala",
    type: "Full-Time",
    workMode: "On-site",
    skillsRequired: ["SEO", "Social Media Marketing", "Google Ads", "Analytics"],
    salaryMin: 250000,
    salaryMax: 400000,
  },
  {
    title: "QA Engineer (Manual + Automation)",
    description:
      "Own the quality process for our web application. Write test cases, perform manual testing, and build automation scripts using Selenium or Cypress to catch regressions before release.",
    location: "Pune, Maharashtra",
    type: "Full-Time",
    workMode: "Hybrid",
    skillsRequired: ["Manual Testing", "Selenium", "Cypress", "Bug Tracking"],
    salaryMin: 350000,
    salaryMax: 550000,
  },
  {
    title: "Full Stack Developer Intern",
    description:
      "Work across our entire stack — from React frontend to Node.js/Express backend and MongoDB — under the guidance of senior engineers. Ideal for someone looking to gain hands-on production experience.",
    location: "Remote",
    type: "Internship",
    workMode: "Remote",
    skillsRequired: ["React", "Node.js", "MongoDB", "Git"],
    salaryMin: 12000,
    salaryMax: 18000,
  },
  {
    title: "DevOps Engineer",
    description:
      "Manage CI/CD pipelines, cloud infrastructure, and deployment automation. Experience with Docker, AWS, and monitoring tools is a strong plus. You'll help us scale infrastructure reliably as we grow.",
    location: "Bengaluru, Karnataka",
    type: "Full-Time",
    workMode: "On-site",
    skillsRequired: ["Docker", "AWS", "CI/CD", "Linux"],
    salaryMin: 600000,
    salaryMax: 1000000,
  },
  {
    title: "Content Writer (Tech)",
    description:
      "Create clear, engaging technical content including blog posts, documentation, and product guides. Strong writing skills and ability to simplify technical concepts for different audiences are essential.",
    location: "Remote",
    type: "Part-Time",
    workMode: "Remote",
    skillsRequired: ["Content Writing", "SEO", "Technical Writing"],
    salaryMin: 15000,
    salaryMax: 25000,
  },
  {
    title: "Business Analyst",
    description:
      "Bridge the gap between business needs and technical solutions. Gather requirements, create documentation, and work with engineering teams to ensure features meet stakeholder expectations.",
    location: "Chennai, Tamil Nadu",
    type: "Full-Time",
    workMode: "Hybrid",
    skillsRequired: ["Requirement Analysis", "SQL", "Documentation", "Agile"],
    salaryMin: 400000,
    salaryMax: 650000,
  },
  {
    title: "Junior Software Engineer",
    description:
      "Great entry-level opportunity for freshers to work on real production code. You'll be mentored by senior developers while contributing to feature development, bug fixes, and code reviews.",
    location: "Kochi, Kerala",
    type: "Full-Time",
    workMode: "On-site",
    skillsRequired: ["JavaScript", "Git", "Problem Solving"],
    salaryMin: 300000,
    salaryMax: 500000,
  },
  {
    title: "Product Design Intern",
    description:
      "Support the product design team with wireframes, mockups, and user flow diagrams. You'll get exposure to the full design process from research to high-fidelity prototypes.",
    location: "Remote",
    type: "Internship",
    workMode: "Remote",
    skillsRequired: ["Figma", "Wireframing", "User Flows"],
    salaryMin: 8000,
    salaryMax: 12000,
  },
  {
    title: "Finance Operations Associate",
    description:
      "Handle day-to-day financial operations including invoicing, reconciliation, and reporting. Strong Excel skills and attention to detail required. Prior fintech experience is a plus but not mandatory.",
    location: "Mumbai, Maharashtra",
    type: "Full-Time",
    workMode: "On-site",
    skillsRequired: ["Excel", "Accounting", "Financial Reporting"],
    salaryMin: 350000,
    salaryMax: 550000,
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for seeding...");

    // Clear existing data (comment these out if you want to keep existing data)
    await Job.deleteMany({});
    await Application.deleteMany({});
    await User.deleteMany({ email: { $in: employers.map((e) => e.email) } });
    await User.deleteMany({ email: sampleStudent.email });
    console.log("Cleared existing seed-related data");

    // Create employer users (password hashing happens automatically via pre-save hook)
    const createdEmployers = [];
    for (const emp of employers) {
      const user = await User.create(emp);
      createdEmployers.push(user);
    }
    console.log(`Created ${createdEmployers.length} employer accounts`);

    // Create one sample student account
    const student = await User.create(sampleStudent);
    console.log("Created 1 sample student account");

    // Create jobs, distributing them across employers and assigning company names
    const jobsToCreate = jobTemplates.map((template, index) => {
      const employer = createdEmployers[index % createdEmployers.length];
      const deadline = new Date();
      deadline.setDate(deadline.getDate() + 30 + index); // spread deadlines out

      return {
        ...template,
        company: employer.companyName,
        postedBy: employer._id,
        status: "approved", // so they show up immediately on the live site
        applicationDeadline: deadline,
        applicantsCount: Math.floor(Math.random() * 15),
      };
    });

    const createdJobs = await Job.insertMany(jobsToCreate);
    console.log(`Created ${createdJobs.length} job listings`);

    // Create a couple of sample applications from the demo student
    const applicationsToCreate = [
      {
        job: createdJobs[0]._id,
        applicant: student._id,
        coverLetter:
          "I'm excited to apply for this role. My MERN stack background and project experience align well with what you're looking for.",
        resumeUrl: "",
        status: "applied",
      },
      {
        job: createdJobs[2]._id,
        applicant: student._id,
        coverLetter:
          "I'd love to bring my backend development skills to your team and contribute to your platform's growth.",
        resumeUrl: "",
        status: "shortlisted",
      },
    ];

    await Application.insertMany(applicationsToCreate);
    console.log(`Created ${applicationsToCreate.length} sample applications`);

    console.log("\n✅ Seeding complete!");
    console.log(`   Employers: ${createdEmployers.length}`);
    console.log(`   Jobs: ${createdJobs.length}`);
    console.log(`   Student demo login: ${sampleStudent.email} / ${sampleStudent.password}`);
    console.log(`   Employer demo login: ${employers[0].email} / ${employers[0].password}`);

    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
};

seedDatabase();