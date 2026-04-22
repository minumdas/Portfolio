// assets.jsx
import profilepic from '../assets/profile.jpg';
import facebook from '../assets/facebook.png';
import instagram from '../assets/instagram.png';
import javaIcon from '../assets/java.png';
import htmlIcon from '../assets/htmlcss.png';
import bootstrapIcon from '../assets/bootstrap.png';
import phpIcon from '../assets/php.png';
import sqlIcon from '../assets/sql.png';
import reactIcon from '../assets/react.png';
import jsIcon from '../assets/js.png';

export const skillSets = [
  { name: "Java", icon: javaIcon },
  { name: "HTML/CSS", icon: htmlIcon },
  { name: "Bootstrap", icon: bootstrapIcon },
  { name: "PHP", icon: phpIcon },
  { name: "SQL", icon: sqlIcon },
  { name: "React", icon: reactIcon },
  { name: "JavaScript", icon: jsIcon },
];
export const assets = {
    profilepic
};

export const socialImage = [
    facebook,
    instagram
];

export const experienceData = [ 
    {
        timeline: "Oct 2022 - Present",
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
        timeline: "Oct 2022 - Present",
        degree: "MCA",
        institution: "Rajalakshmi Engineering College",
        description: `MCA student at Rajalakshmi Engineering College with focus on software development, programming, and database management.`
    },
];

export const ProjectData = [
  {
    name: "IBM Sterling WMS Support & Optimization",
    role: "Support Engineer",
    designation: "Support Engineer",
    description: "Provided application support for IBM Sterling WMS, handled incidents, implemented patches and upgrades, monitored system performance, and assisted end-users with warehouse operations."
  },
  {
    name: "Workflow Automation & Issue Resolution",
    role: "Support Engineer",
    designation: "Support Engineer",
    description: "Streamlined warehouse workflows by troubleshooting process bottlenecks, resolving system issues, and coordinating with functional teams to ensure smooth operations and minimal downtime."
  },
  {
    name: "Reporting & Performance Monitoring",
    role: "Support Engineer",
    designation: "Support Engineer",
    description: "Generated and analyzed operational reports, monitored system performance, and implemented corrective measures to improve efficiency and data accuracy in IBM Sterling WMS."
  },
  {
    name: "Personal Portfolio Website",
    role: "Frontend Developer",
    designation: "React Developer",
    description: "Developed a personal portfolio website using React, CSS, and Bootstrap, showcasing projects, skills, and experience. Implemented responsive design and reusable components."
  },
  {
    name: "Digital Card Application",
    role: "Full Stack Developer",
    designation: "Developer",
    description: "Built a web application for digital business cards using HTML, CSS, Bootstrap, JavaScript, and PHP for backend. Enabled user registration, card creation, and sharing functionality."
  },
  {
    name: "Tour & Packages Website",
    role: "Full Stack Developer",
    designation: "Developer",
    description: "Developed a dynamic website to showcase tour packages using PHP, SQL, JavaScript, CSS, and Bootstrap. Implemented features for package listings, user registration, booking forms, and payment integration."
  },
  {
    name: "Trading Website",
    role: "Full Stack Developer",
    designation: "Developer",
    description: "Built a trading platform for buying and selling stocks using PHP and SQL for backend, and JavaScript, CSS, Bootstrap for frontend. Implemented real-time data updates and secure user authentication."
  },
  {
    name: "Hotel Room Booking Desktop Application",
    role: "Desktop Application Developer",
    designation: "Developer",
    description: "Created a desktop application for hotel room bookings using PHP, SQL, and Bootstrap for UI styling. Features included room management, booking history, and invoice generation."
  },
  {
    name: "Printing Website (like Vistaprint)",
    role: "Full Stack Developer",
    designation: "Developer",
    description: "Developed a printing website for custom products using PHP, SQL, JavaScript, CSS, and Bootstrap. Users could design, preview, and order printed products online, with admin panel for order management."
  }
];
