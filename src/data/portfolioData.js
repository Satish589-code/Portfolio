const portfolioData = {
  name: "Satish Prajapati",
  initials: "SP",
  roles: [
    "Software Developer",
    "Java & Backend Enthusiast",
    "Problem Solver",
    "BCA 2026 Graduate",
  ],
  location: "Mumbai, Maharashtra, India",
  email: "satish1prajapati0157@gmail.com",
  phone: "+91 9324246878",
  github: "https://github.com/Satish589-code",
  linkedin: "https://www.linkedin.com/in/satish-prajapati589",
  bio: "Entry-level software developer with strong fundamentals in Java, Web Technologies, and SQL. Solid grasp of OOP, backend logic, and problem-solving. Currently pursuing BCA and actively looking for internships or entry-level roles where I can grow through real-world projects.",

  softSkills: [
    "Attention to Detail",
    "Adaptability",
    "Process-Oriented Thinking",
    "Time Management",
  ],
  languages: ["English", "Hindi"],
  hobbies: ["Fitness", "Guitar (Beginner)", "Trekking"],

  skills: [
    {
      category: "Programming Languages",
      items: [
        { name: "Java", devicon: "devicon-java-plain colored" },
        { name: "Python", devicon: "devicon-python-plain colored" },
        { name: "PHP", devicon: "devicon-php-plain colored" },
        { name: "SQL", devicon: "devicon-mysql-plain colored" },
        { name: "ASP.NET", devicon: "devicon-dotnetcore-plain colored" },
        { name: "Android", devicon: "devicon-android-plain colored" },
        { name: "PostgreSQL", devicon: "devicon-postgresql-plain colored" },
      ],
    },
    {
      category: "Web Technologies",
      items: [
        { name: "HTML5", devicon: "devicon-html5-plain colored" },
        { name: "CSS3", devicon: "devicon-css3-plain colored" },
        { name: "JavaScript", devicon: "devicon-javascript-plain colored" },
      ],
    },
    {
      category: "Tools & Platforms",
      items: [
        { name: "Git", devicon: "devicon-git-plain colored" },
        { name: "GitHub", devicon: "devicon-github-original colored" },
        { name: "VS Code", devicon: "devicon-vscode-plain colored" },
        { name: "IntelliJ IDEA", devicon: "devicon-intellij-plain colored" },
        { name: "Android Studio", devicon: "devicon-androidstudio-plain colored" },
      ],
    },
  ],

  projects: [
    {
      title: "ProptiWork",
      subtitle: "Task & Productivity Management System",
      year: "2026",
      description:
        "Designed modules for task assignment, tracking, and user activity monitoring. Implemented backend logic with Java & PostgreSQL. Focused on scalability, clean data flow, and real-world CRUD operations with role-based access control.",
      tech: ["Java", "PostgreSQL", "Backend", "CRUD", "Role-Based Access"],
      github: "https://github.com/",
      live: "https://proptiwork.vercel.app/",
      accentColor: "#00FFB2",
    },
  ],

  education: [
    {
      degree: "Bachelor of Computer Application (BCA)",
      institute: "Mumbai University",
      year: "2023 – 2026",
      status: "Completed",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institute: "Maharashtra State Board",
      year: "2023",
      status: "Completed",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institute: "Maharashtra State Board",
      year: "2020",
      status: "Completed",
    },
  ],

  // EmailJS config — get these from https://emailjs.com
  emailjs: {
    serviceId: "service_suv9c4j",
    templateId: "template_ip2e6fp",
    publicKey: "HHFpHdfTUxq2kXrTh",
  },

  // Music player — replace with your own mp3 path or URL
 playlist: [
  "/music/Blinding Lights.mp3",
  "/music/Sunflower.mp3",
],
  musicLabel: "satish's playlist",
};

export default portfolioData;
