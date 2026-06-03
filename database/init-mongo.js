const database = db.getSiblingDB("mydatabase");

database.createUser({
  user: process.env.MONGO_APP_USERNAME || "appuser",
  pwd: process.env.MONGO_APP_PASSWORD || "change-me-in-real-environments",
  roles: [{ role: "readWrite", db: "mydatabase" }],
});

database.footerData.insertOne({
  faculty: "Faculty of Mathematics, Physics and Informatics",
  address: "Wita Stwosza 57, 80-308 Gdansk",
  telephone: "+48 58 523 20 00",
  mail: "office@example.edu.pl",
  reception: "Reception: Monday-Friday 8:00-15:00",
  "faculty facebook": {
    inscription: "Faculty Facebook",
    link: "https://example.com",
  },
  "office facebook": {
    inscription: "Office Facebook",
    link: "https://example.com",
  },
  "information about": [
    { inscription: "Study programme", link: "/" },
    { inscription: "Admissions", link: "/" },
  ],
  "information for": [
    { inscription: "Students", link: "/" },
    { inscription: "Candidates", link: "/" },
  ],
  other: [
    { inscription: "Contact", link: "/" },
    { inscription: "Privacy policy", link: "/" },
  ],
});

database.headerData.insertOne({
  "UG-logo-link": "/",
  "header-inscryptions": [
    { name: "Home", link: "/" },
    { name: "Roadmap", link: "/roadmap-enter/semester-1" },
  ],
  "icons-links": {
    radioIcon: "https://example.com/radio",
    postIcon: "mailto:office@example.edu.pl",
    disabilityIcon: "https://example.com/accessibility",
    enIcon: "/",
  },
});

database.mainSiteData.insertOne({
  fieldfOfStudy: "Practical Informatics",
  "subject-description": "Example study path for a cloud-ready containerized application.",
  "program-overview": "The programme introduces software engineering, databases, cloud systems and DevSecOps practices.",
  skills: ["Programming", "Databases", "Cloud", "Security"],
  "career-prospects": "Graduates can work as software engineers, cloud engineers or DevOps specialists.",
});

database.subjectListData.insertOne({
  "semester-1": [
    {
      "subject-name": "Programming Basics",
      "subject-description": "Introduction to programming and problem solving.",
      ECTS: 6,
      lecture: "30h",
      laboratory: "45h",
      language: "English",
      "professor-lecture": "Example Lecturer",
      link: "https://example.com/syllabus/programming-basics",
      skills: [
        {
          "skill-name": "JavaScript",
          description: "Write simple JavaScript programs and understand basic language constructs.",
        },
        {
          "skill-name": "Debugging",
          description: "Use basic debugging techniques to find and fix defects.",
        },
      ],
    },
    {
      "subject-name": "Databases",
      "subject-description": "Introduction to document and relational databases.",
      ECTS: 5,
      lecture: "30h",
      laboratory: "30h",
      language: "English",
      "professor-lecture": "Example Lecturer",
      link: "https://example.com/syllabus/databases",
      skills: [
        {
          "skill-name": "MongoDB",
          description: "Model and query simple MongoDB collections.",
        },
        {
          "skill-name": "Data Modeling",
          description: "Design basic data structures for application features.",
        },
      ],
    },
  ],
  "semester-2": [
    {
      "subject-name": "Cloud Fundamentals",
      "subject-description": "Basics of containers, orchestration and cloud deployment.",
      ECTS: 5,
      lecture: "30h",
      laboratory: "30h",
      language: "English",
      "professor-lecture": "Example Lecturer",
      link: "https://example.com/syllabus/cloud-fundamentals",
      skills: [
        {
          "skill-name": "Docker",
          description: "Build and run application containers.",
        },
        {
          "skill-name": "Kubernetes",
          description: "Deploy simple workloads to Kubernetes.",
        },
      ],
    },
  ],
});
