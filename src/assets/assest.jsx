// assets.jsx
import profilepic from '../assets/profile.png';
import facebook from '../assets/facebook.png';
import instagram from '../assets/instagram.png';
import javaIcon from '../assets/java.png';
import htmlIcon from '../assets/htmlcss.png';
import bootstrapIcon from '../assets/bootstrap.png';
import phpIcon from '../assets/php.png';
import sqlIcon from '../assets/sql.png';
import reactIcon from '../assets/react.png';
import jsIcon from '../assets/js.png';
import github from '../assets/github.png';
import linkedin from '../assets/linkedin.png';


export const professionalSkills = [
  {
    category: "Backend",
    skills: ["Java", "Spring Boot", "Hibernate", "JPA"]
  },
  {
    category: "Frontend",
    skills: ["React.js", "JavaScript", "HTML", "CSS", "Bootstrap"]
  },
  {
    category: "Database",
    skills: ["MySQL"]
  },
  {
    category: "Tools",
    skills: ["Postman", "Git"]
  },
  {
    category: "Other",
    skills: ["REST APIs", "JWT Authentication", "SQL Debugging", "IBM Sterling OMS/WMS"]
  }
];
export const assets = {
  profilepic
};

export const socialImage = [
  {
    icon: instagram,
    url: "https://www.instagram.com/minumdas"
  },
  {
    icon: github,
    url: "https://github.com/minumdas"
  },
  {
    icon: linkedin,
    url: "https://www.linkedin.com/in/minu-m-das-b04229223/"
  },
];

export const experienceData = [
  {
    timeline: "Oct 2022 - Sep 2025",
    position: "Software consultant",
    company: "Tariva Technology Pvt Ltd",
    description: `Managed IBM Sterling WMS application support, handling incident management, system monitoring, and troubleshooting to minimize operational downtime.
Collaborated with functional and technical teams to implement patches, upgrades, and process improvements.
Generated reports and provided end-user assistance for order fulfillment, inventory, and warehouse processes.`
  },
  {
    timeline: "May 2021 - Sep 2022",
    position: "Software developer",
    company: "Megaspot Innovations Pvt Ltd",
    description: `PHP Developer with hands-on experience in HTML, CSS, Bootstrap, and JavaScript to design and develop responsive web applications and desktop solutions.

Built user-friendly interfaces and dynamic features, ensuring seamless functionality across platforms.

Collaborated with cross-functional teams to implement enhancements, troubleshoot issues, and optimize application performance.

Delivered scalable and maintainable solutions, improving efficiency and user experience.`
  },
  {
    timeline: "May 2017 - Mar 2018",
    position: "Resource Coordinator",
    company: "Jarulss Technology Pvt Ltd",
    description: `Worked as a Resource Coordinator at Jarulss Technology Pvt Ltd, managing the company’s application to send messages, homework notifications, and absentee alerts for Al Ameen School.

Coordinated communication between teachers, students, and parents, ensuring timely updates and smooth information flow.

Assisted in maintaining records and streamlining daily administrative tasks using the application.`
  },
];

export const educationData = [
  {
    timeline: "May 2011 - May 2014",
    degree: "MCA",
    institution: "Rajalakshmi Engineering College",
    description: `MCA student at Rajalakshmi Engineering College with focus on software development, programming, and database management.`
  },
];

export const ProjectData = [
  {
    name: "Expense Sharing Application",
    role: "Full Stack Developer",
    designation: "Developer",
    description: "Developed REST APIs using Spring Boot, implemented JPA relationships (User, Group, Expense, Split), and integrated MySQL. Implemented JWT authentication, connected React frontend using Axios, and tested APIs using Postman."
  },
  {
    name: "E-Commerce Web Application",
    role: "Full Stack Developer",
    designation: "Developer",
    description: "Developed a full-stack e-commerce app using Spring Boot, React, and MySQL. Designed RESTful APIs for product management, handled authentication with JWT, and implemented core features like cart, order placement, and checkout flow."
  },
  {
    name: "Employee Management System",
    role: "Backend Developer",
    designation: "Developer",
    description: "Developed RESTful APIs using Spring Boot for CRUD operations on employee records. Integrated MySQL using Spring Data JPA, implemented layered architecture, structured database schemas with relationships, and ensured robust backend processing with exception handling."
  },
  {
    name: "Personal Portfolio Website",
    role: "Frontend Developer",
    designation: "Developer",
    description: "Developed a responsive and visually appealing Personal Portfolio website within 1 month, showcasing skills, projects, and achievements to enhance professional online presence and attract potential employers."
  }
];
