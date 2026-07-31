import { ResumeData } from '../types';

export const portfolioData: ResumeData = {
  personal: {
    fullName: "NIVETHA V",
    title: "B.Tech. in AI & DS",
    headline: "Entry-Level AI & Data Science Engineer | CNN-LSTM, Healthcare ML & Infosys Springboard Scholar",
    email: "nivethav535@gmail.com",
    phone: "+91 8122596623",
    location: "Karur / Boothangudi, Tamil Nadu, India",
    linkedin: "https://www.linkedin.com/in/nivetha-v-3004062a5/",
    github: "https://github.com/Nivetha112006",
    leetcode: "https://leetcode.com/u/Nivetha_Vijayakumar/",
    website: "https://github.com/Nivetha112006",
    status: "Available for Entry-Level AI/ML, Data Science & Software Engineering Roles",
    languages: ["Tamil", "English"],
    summary: "To obtain an entry-level engineering position where I can utilize my technical knowledge, communication skills, and problem-solving abilities to contribute to organizational objectives while gaining practical experience and advancing my professional career through continuous learning and innovation."
  },
  education: [
    {
      degree: "B.Tech. in Artificial Intelligence & Data Science (AI&DS)",
      institution: "V.S.B. Engineering College, Karur",
      period: "2023 — 2027 (Batch)",
      gpa: "8.19 CGPA (upto VI semester)",
      honors: "• Sports Day Coordinator • Coding Club Volunteer",
      courses: [
        "Artificial Intelligence & Machine Learning",
        "Deep Learning (CNN & LSTM Architectures)",
        "Data Science & Predictive Analytics",
        "Java Programming (NPTEL Gold Batch)",
        "Database Management Systems (SQL)",
        "Python Programming & Data Structures"
      ]
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "S.D.Sion Matric Higher Secondary School, Boothangudi",
      period: "2022 — 2023",
      gpa: "73% Percentage",
      honors: "State-Level Throwball Player • District Athletics Player",
      courses: [
        "Mathematics & Calculus",
        "Physics & Electronics",
        "Chemistry",
        "Computer Science Fundamentals"
      ]
    },
    {
      degree: "Secondary School Leaving Certificate (SSLC)",
      institution: "S.D.Sion Matric Higher Secondary School, Boothangudi",
      period: "2020 — 2021",
      gpa: "Passed (Covid Batch)",
      honors: "School Sports Team Lead",
      courses: [
        "Science & Mathematics",
        "Social Sciences",
        "English & Regional Language"
      ]
    }
  ],
  experiences: [
    {
      id: "exp-1",
      role: "AI / ML Virtual Intern (Virtual Internship 6.0)",
      company: "Infosys Springboard",
      location: "Remote / Online",
      period: "October 6, 2025 — December 10, 2025",
      type: "Internship",
      summary: "Developed an end-to-end AI model to predict football player transfer prices using multi-source data under the Infosys Springboard virtual internship track.",
      bulletPoints: [
        "Integrated multi-source data repositories including player statistics, historical transfer fees, performance indices, and physical attributes.",
        "Performed extensive exploratory data analysis (EDA), data cleaning, feature encoding, scaling, and correlation matrix analysis using Python.",
        "Engineered and trained machine learning regression models (Random Forest, Gradient Boosting, Ridge Regression) to accurately predict player market values.",
        "Evaluated model performance using RMSE, MAE, and R² metrics, delivering a complete technical report and demonstration to Infosys Springboard mentors."
      ],
      skillsUsed: ["Python", "Machine Learning", "Pandas", "Scikit-Learn", "Regression Modeling", "Data Preprocessing"],
      metrics: "Infosys Springboard Internship Certified | Multi-Source ML Transfer Valuation Model"
    },
    {
      id: "exp-2",
      role: "Hostel Sports Day Coordinator & Coding Club Volunteer",
      company: "V.S.B. Engineering College",
      location: "Karur, Tamil Nadu",
      period: "2023 — Present",
      type: "Full-time",
      summary: "Serving as a student leader on campus coordinating sports events and assisting peers in technical coding club activities.",
      bulletPoints: [
        "Coordinated the college Hostel Sports Day tournaments, managing event schedules, team registrations, and logistics.",
        "Volunteered in Coding Club workshops, assisting junior students with core programming concepts in Java, Python, and SQL.",
        "Represented school and college in State-Level Throwball competitions and District-Level Athletic tournaments."
      ],
      skillsUsed: ["Leadership", "Event Coordination", "Java", "Python", "Problem Solving", "Teamwork"],
      metrics: "State-Level Throwball Player | District Athletics Competitor"
    }
  ],
  projects: [
    {
      id: "proj-0",
      title: "Placement AI - Corporate Placement Prep Platform",
      category: "GenAI & LLMs",
      shortDescription: "Developed Placement AI, an AI-powered platform for end-to-end placement preparation, mock interviews, skill diagnostics, and performance analytics.",
      fullDescription: "Architected Placement AI, a comprehensive AI-driven platform designed to automate end-to-end placement preparation for engineering students. Features include AI mock interview feedback, automated technical skill diagnostics, resume ATS scoring, and personal performance analysis.",
      impactMetrics: ["End-to-End Placement Prep Platform", "AI Interview & Skill Diagnostics Engine", "Automated Performance Analytics"],
      techStack: ["Java", "Python", "SQL", "JavaScript", "HTML/CSS", "Machine Learning", "NLP"],
      architectureSummary: "Student Input / Resume -> Skill Assessment Engine -> Mock Interview Evaluator -> Analytics Dashboard -> Personal Placement Readiness Score.",
      githubUrl: "https://github.com/Nivetha112006",
      demoUrl: "#interactive-demo",
      featured: true,
      interactiveType: "llm-playground"
    },
    {
      id: "proj-1",
      title: "Detecting Violence in Video using CNN and LSTM",
      category: "Computer Vision",
      shortDescription: "Developed a CNN-LSTM deep learning model for detecting and classifying violent and non-violent activities in surveillance videos (2026).",
      fullDescription: "Engineered an intelligent surveillance analytics system using a hybrid CNN-LSTM deep learning architecture. Spatial frame features are extracted using Convolutional Neural Networks and passed to Long Short-Term Memory recurrent layers to capture temporal dynamics, enabling real-time detection and classification of violent vs non-violent events in surveillance feeds.",
      impactMetrics: ["Spatial-Temporal CNN-LSTM Pipeline", "Real-Time Surveillance Detection", "Automated Threat Alert Classification"],
      techStack: ["Python", "CNN", "LSTM", "TensorFlow", "OpenCV", "Deep Learning", "Video Analytics"],
      architectureSummary: "Surveillance Video Stream -> Frame Sampling -> CNN Spatial Feature Extractor -> LSTM Temporal Sequence Encoder -> Binary Violence Classifier (Violent / Non-Violent).",
      githubUrl: "https://github.com/Nivetha112006",
      demoUrl: "#interactive-demo",
      featured: true,
      interactiveType: "vision-detector"
    },
    {
      id: "proj-2",
      title: "AI Powered Healthcare Symptoms Analyses",
      category: "GenAI & LLMs",
      shortDescription: "Developed an AI-based healthcare application for symptom-based disease prediction and severity classification (Mild, Moderate, and Critical) (2025).",
      fullDescription: "Developed an AI-driven healthcare diagnostic application that analyzes user-submitted medical symptoms to predict potential diseases and classify severity into Mild, Moderate, and Critical categories for early triage. Won Second Prize at the National Level Symposium at Kongunadu College of Engineering and Technology.",
      impactMetrics: ["2nd Place Award Winner at National Level Symposium 2025", "3-Tier Severity Triage (Mild / Moderate / Critical)", "Symptom Disease Prediction Engine"],
      techStack: ["Python", "Machine Learning", "Scikit-Learn", "HTML", "CSS", "JavaScript", "SQL", "Healthcare Analytics"],
      architectureSummary: "User Symptoms Input -> Feature Preprocessing -> Disease Classifier -> Severity Classification (Mild/Moderate/Critical) -> Diagnostic Report Generator.",
      githubUrl: "https://github.com/Nivetha112006",
      demoUrl: "#interactive-demo",
      paperUrl: "https://github.com/Nivetha112006",
      featured: true,
      interactiveType: "llm-playground"
    },
    {
      id: "proj-3",
      title: "AI Model to Predict Football Player Transfer Prices",
      category: "Data Engineering",
      shortDescription: "Predictive ML regression model developed during Infosys Springboard Virtual Internship 6.0 utilizing multi-source sports datasets (2025).",
      fullDescription: "Architected a data analytics and predictive machine learning pipeline that aggregates multi-source sports metrics (player stats, historical transfers, performance) to estimate transfer prices with high accuracy.",
      impactMetrics: ["Infosys Springboard Virtual Internship 6.0 Project", "Multi-Source Data Fusion & EDA", "Predictive Regression Valuation Engine"],
      techStack: ["Python", "Pandas", "Scikit-Learn", "Matplotlib", "Seaborn", "Regression Analysis"],
      architectureSummary: "Multi-Source Raw Sports Data -> Cleaning & Feature Engineering -> Regression Model Suite -> Transfer Price Prediction Engine.",
      githubUrl: "https://github.com/Nivetha112006",
      demoUrl: "#interactive-demo",
      featured: true,
      interactiveType: "pipeline-simulator"
    }
  ],
  skills: [
    {
      name: "Programming Languages & Web Tech",
      icon: "Code",
      skills: [
        { name: "Java (NPTEL Gold Batch Certified)", level: 95, experienceYears: 2, tags: ["OOP", "Data Structures", "Gold Batch"], isHot: true },
        { name: "Python", level: 92, experienceYears: 2, tags: ["NumPy", "Pandas", "Scikit-Learn"], isHot: true },
        { name: "SQL", level: 88, experienceYears: 2, tags: ["Database Queries", "Joins", "Data Analysis"], isHot: true },
        { name: "HTML & CSS", level: 90, experienceYears: 2, tags: ["Responsive Web", "UI Design"] },
        { name: "JavaScript", level: 85, experienceYears: 2, tags: ["DOM Manipulation", "Web Interactivity"] }
      ]
    },
    {
      name: "AI, Deep Learning & Machine Learning",
      icon: "Brain",
      skills: [
        { name: "Convolutional Neural Networks (CNN)", level: 92, experienceYears: 2, tags: ["Computer Vision", "Video Classification"], isHot: true },
        { name: "Long Short-Term Memory (LSTM)", level: 90, experienceYears: 2, tags: ["Temporal Sequence Modeling", "Video Analytics"], isHot: true },
        { name: "Machine Learning & Regression", level: 92, experienceYears: 2, tags: ["Scikit-Learn", "Predictive Modeling"], isHot: true },
        { name: "Healthcare Disease Prediction & Severity Classification", level: 94, experienceYears: 2, tags: ["Mild/Moderate/Critical", "Medical AI"] },
        { name: "OpenCV & Video Processing", level: 86, experienceYears: 1, tags: ["Frame Extraction", "Computer Vision"] }
      ]
    },
    {
      name: "Data Analytics, Visualization & Tools",
      icon: "Database",
      skills: [
        { name: "Data Visualization in PowerPoint (Coursera Certified)", level: 95, experienceYears: 2, tags: ["Charts", "Executive Reporting"], isHot: true },
        { name: "IoT & Digital Transformation (NASSCOM Certified)", level: 88, experienceYears: 1, tags: ["IoT Architecture", "Smart Systems"] },
        { name: "Git & GitHub", level: 90, experienceYears: 2, tags: ["Version Control", "Nivetha112006"] },
        { name: "LeetCode Problem Solving", level: 88, experienceYears: 2, tags: ["Nivetha_Vijayakumar", "Algorithms"] }
      ]
    }
  ],
  publications: [
    {
      id: "pub-1",
      title: "AI Powered Healthcare Symptoms Analyses",
      venue: "National Level Symposium at Kongunadu College of Engineering and Technology [Autonomous], Namakkal - Trichy Main Road",
      date: "2025",
      authors: ["Nivetha V", "Dept. of AI & DS, V.S.B. Engineering College"],
      abstract: "Presented research paper on an AI-based healthcare application for symptom-based disease prediction and severity classification (Mild, Moderate, Critical). Awarded Second Prize (2nd Place) at the National Level Symposium.",
      doi: "National Level Symposium Winner (Second Prize)",
      pdfUrl: "https://github.com/Nivetha112006",
      citations: 0
    }
  ],
  certifications: [
    {
      id: "cert-1",
      title: "Programming in Java — Gold Batch",
      issuer: "NPTEL",
      date: "Jul — Oct 2025",
      badgeIcon: "CheckCircle",
      credentialUrl: "https://nptel.ac.in",
      skills: ["Java", "Data Structures", "OOP Principles", "Exception Handling"]
    },
    {
      id: "cert-2",
      title: "Introduction to IoT and Digital Transformation",
      issuer: "NASSCOM",
      date: "March 2026",
      badgeIcon: "Award",
      credentialUrl: "https://nasscom.in",
      skills: ["IoT Concepts", "Digital Transformation", "Smart Systems"]
    },
    {
      id: "cert-3",
      title: "Data Visualization in Microsoft PowerPoint",
      issuer: "Coursera",
      date: "December 2025",
      badgeIcon: "Award",
      credentialUrl: "https://coursera.org",
      skills: ["Data Visualization", "Executive Presentation", "Charts & Graphs"]
    },
    {
      id: "cert-4",
      title: "Virtual Internship 6.0 (B4-5): AI Model for Football Transfer Prices",
      issuer: "Infosys Springboard",
      date: "October 6, 2025 — December 10, 2025",
      badgeIcon: "Cloud",
      credentialUrl: "https://springboard.infosys.com",
      skills: ["Machine Learning", "Python", "Data Cleaning", "Feature Engineering", "Regression"]
    }
  ],
  awards: [
    {
      id: "award-1",
      title: "Second Prize (2nd Place) — Paper Presentation",
      event: "National Level Symposium at Kongunadu College of Engineering and Technology [Autonomous]",
      place: "Second Prize Winner",
      date: "2025",
      description: "Awarded Second Prize for presenting research paper on 'AI Powered Healthcare Symptoms Analyses' among top engineering students.",
      prize: "Second Prize Trophy & Certificate"
    },
    {
      id: "award-2",
      title: "State-Level Throwball Player",
      event: "School State Level Sports Competitions",
      place: "State Level Representative",
      date: "School Years",
      description: "Represented school in state-level throwball tournaments, showcasing leadership and athletic sportsmanship."
    },
    {
      id: "award-3",
      title: "District-Level Athletics Competitor",
      event: "District Level Athletics Meet",
      place: "District Competitor",
      date: "School Years",
      description: "Competed in district-level athletics events during school years."
    }
  ]
};
